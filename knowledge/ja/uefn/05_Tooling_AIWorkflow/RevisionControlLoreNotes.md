# リビジョン管理（Lore）と AI 作業の注意点

> 要約: UEFN のリビジョン管理（Lore）で、チェックアウト・ロック・同期・コンフリクトが AI / MCP 作業にどう影響するかと、その対策。`.uplugin` / `.uefnproject` が常にチェックアウト状態になる原因（Verse パスのアカウント差）と CLI でのサブミット、Git との併用、クローンが古い `main` を掴む原因（UEFN の自動バックアップが作る personal ブランチ）と `main` への取り込み、自動バックアップ後に過去の時点へ戻す方法も。チーム開発で AI に変更させるときに使う。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとに印を付ける。実機・CLI の観察）

## 問題 / 背景
- 他者がチェックアウト中のパッケージに MCP で書くと、エディタが少し後に書き込みを取り消し（`Undo Set Property`）、ダイアログで停止する。この間 MCP 全体が応答しない。
- チェックアウト失敗のままローカル保存すると、同期の競合解決でこちらの変更が消える。
- 同期直後・ビルド前の保存で entity の Verse component が全部外れる事故がある（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。
- MCP の破壊系ツールは Undo 保証が無い。

## 解決策

### 1. 変更前
- 変更系スクリプト・破壊系 MCP ツールの前にチェックイン（またはプロジェクト外へ退避）する。
- 対象のロックを確認する（`lore lock query`）。他者がロック中なら書かない。子 entity の追加は親 entity のパッケージを書き換える点に注意。
  - CLI の場所（片側だけ確認・v43.00）: Fortnite のインストール先の `FortniteGame\Binaries\Win64\lore.exe`（PATH には無い）。プロジェクトのフォルダで `lore status` / `lore lock query` が使える。`lock query` は `<相対パス> by <ユーザー ID> on branch <ID>` の行で返り、自分の ID は `.lore/config.toml` の `identity`。entity は `Content/<Proj>/<entity 名>.uasset`、デバイスは `Content/__ExternalActors__/...` のパッケージ単位でロックされる。Verse や md もロック対象。
  - ロック中でもローカルのファイルは書けてしまう（Verse・md）。その変更はチェックイン時に競合するので、ロック中の Verse を直したいときは変更内容を Todo に残し、ロックを持つ人に渡す。
- UMG などを MCP で触る前は `is_dirty=false` を確認し、`.uasset` をリビジョン管理外のフォルダへ退避する。

### 2. 変更中
- 書き込みは即読み戻し＋1.5〜2 秒後の再読み戻しで、チェックアウト取り消しを検出する（[McpWriteVerification](McpWriteVerification.md)）。
- ログに「チェックアウトできません」が出たら保存せず人に知らせる。

### 3. 同期後
- Verse をビルドして成功してから保存する。
- 競合解決で自分の変更が消えたら、最新版へ同じ変更を付け直し、両方入った版をすぐチェックインする。

### 4. 無視設定
- `.loreignore` で `Intermediate`、`Saved`、Content 下の作業用画像（png など）を除外する。

### 5. 履歴をレビューに使う
- `lore file history` / `lore diff --source --target -U 0` で人の変更を抽出できる。

### 6. v43 の変化
- 未検証（v43 以降で変わった可能性）: v43.00 で Lore に VS Code での .verse / .uefnproject の差分表示、自動バックアップが入り、VS Code 拡張の名前が `Lore.visx` になった。自前の差分表示・バックアップ手順と重複していないか、拡張名を参照する設定が無いか見直す。

### 7. `.uplugin` / `.uefnproject` が常にチェックアウト状態になり、巻き戻してもすぐ戻る（片側だけ確認・v43.00）
- 原因はビルド回数ではなく **Verse パスのアカウント差**。`.uefnproject` の `bSuppressAutomaticVersePathAssignment` が `false` だと、UEFN はプロジェクトを開くたびに `.uplugin` の `VersePath` と `.uefnproject` の `projectVersePath` を、ログイン中アカウントの Verse パスに書き換える。別アカウントの環境が交互に開くと、depot と手元で 1 行だけ違う状態が続き、巻き戻しても開き直すと戻る。
- 切り分け: `lore diff <ファイル>` で depot との差分を見る。`VersePath` / `projectVersePath` の 1 行だけなら、このパターン。
- 直し方: どのアカウントの Verse パスを正とするか決め（公開や digest のパスに影響するので、運用する側のアカウント）、その環境で `.uefnproject` の `bSuppressAutomaticVersePathAssignment` を `true` にして 2 ファイルをサブミット。以降はどのアカウントで開いても書き換わらない。
- Verse パスにアカウント名が入るのは仕様で避けられない。
- UEFN のウィンドウからサブミットできないときは、同梱の CLI から行える（UEFN を開いたままでよい。ロックが無いことを `lore lock status <ファイル>` で確認してから）:
```
lore.exe --repository <プロジェクトのフォルダ> -P status
lore.exe --repository <プロジェクトのフォルダ> -P diff <ファイル>
lore.exe --repository <プロジェクトのフォルダ> -P stage <ファイル> ...
lore.exe --repository <プロジェクトのフォルダ> -P commit "<メッセージ>"
lore.exe --repository <プロジェクトのフォルダ> -P push
```
  `-P` はページャ無効。`stage` → `commit` はローカル（`Local branch is ahead of remote`）、`push` でリモートに入る。`--dry-run` で確かめられる。`reset <ファイル>` は depot の内容に戻す。

### 8. Git と併用する
- Lore を正としつつ配布・バックアップ用に Git も持つ場合、`.gitignore` は `.loreignore` と同じ除外に `.lore/` を足す。`.gitattributes` で `*.uasset` `*.umap` `*.png` を `binary`、`.uplugin` `.uefnproject` `.verse` `.md` を `text eol=lf`（UEFN は LF で書く。UEFN が後から CRLF に書き直すこともあるが、Git は差分として扱わない）。公式ドキュメント（https://dev.epicgames.com/documentation/fortnite/lore-version-control-best-practices-in-unreal-editor-for-fortnite）には「Do not enable multiple version control methods outside of Lore」とあり、Lore 以外のバージョン管理方式を複数有効にしないよう書かれている（このページは Git に触れていない）。
- Git の `core.autocrlf` は off のまま、`git ls-files --eol` でインデックスに CRLF が無いことを確かめる。Python でテキストを書くときは `newline=''`。
- `Content/Collections` や `Content/Developers` は空フォルダなので Git には載らない（正常）。

### 9. 新しいクローンが古いコードになる（UEFN の自動バックアップは personal ブランチに積まれる）（片側だけ確認・v43.00）
- 症状: 別フォルダにクローンしたら Verse のビルドエラーが大量に出る。中身を見ると数版前の API（前バージョンで消えた関数名など）を呼んでいて、`.uefnproject` の `compatibilityVersion` も古い。UEFN のログの最後に `Rollback failed / unavailable` が出ることもある。
- 原因: UEFN は作業中のファイルを「自動バックアップ」として **`<親ブランチ名>-<32 桁の hash>` という personal ブランチ**（`lore branch info` で `Category: personal`、`Parent: main at <hash>`）にコミットし、push する。UEFN のリビジョン管理ウィンドウからの通常のチェックインもこのブランチに積まれ、**`main` は分岐点のまま動かない**。クローン時の既定は `main` なので、古い分岐点の内容を掴む。
- 切り分け（読むだけ）:
```
lore.exe --repository <クローン> -P branch list              # Remote branches に main-<hash> が無いか
lore.exe --repository <クローン> -P branch info <main-hash>  # Category / Parent / Created
lore.exe --repository <クローン> -P status                   # 今のブランチとリビジョン
```
- 直し方（クローン側を最新にする）: UEFN を閉じてから `sync --reset <main-hash>@LATEST`。`--reset` はローカルで変わっているファイル（古い内容の `.uplugin` / `.uefnproject` など）を捨てて合わせる。sync はそのブランチへ乗り換えるので、以後 `status` のブランチが変わる。
- 正式な `main` にする: 分岐点から `main` が動いていなければ衝突なしで取り込める。
- 取り込む前に差分を見る（読むだけ・片側だけ確認・v43.00）: `branch diff <target> [--source <source>]` は「source の最新が共通祖先から変えたもののうち、target 側に無いもの」を出す。source を省くと今いるブランチ。personal → `main` で何が入るかは `main` に居る状態で次のように見る。
```
lore.exe --repository <クローン> -P --remote branch diff main --source <main-hash>
```
  `Found 0 changes` で `base` と `source` のリビジョンが同じなら、そのブランチは取り込み済み（archive してよい）。`Found N conflicts` は `main` 側でも変わったファイル（古い `.uefnproject` だけの自動バックアップなど）。
```
lore.exe --repository <クローン> -P branch switch main
lore.exe --repository <クローン> -P branch merge <main-hash>
lore.exe --repository <クローン> -P push
```
  以後は `main` で作業・チェックインする。役目を終えた personal ブランチは `branch archive <main-hash>` で一覧から消す（履歴は残る）。UEFN のウィンドウに同等の「main にマージ」があるかは未検証（v43.12）。
- 注意:
  - sync / merge は作業ツリーを入れ替えるので、**UEFN は閉じてから**。開いたままだと、古い状態を読んでいるエディターが自動バックアップで **新しい personal ブランチをもう 1 本作る**（古い `.uplugin` / `.uefnproject` だけが入った `[自動バックアップ] 2 変更` のリビジョン）。できてしまったら中身を `revision info <branch>@LATEST` で確かめて archive する。
  - sync 直後の `status` に「Local branch is behind remote」と出ても、リビジョン番号と差分が一致していればローカルのブランチ記録が追いついていないだけ。UEFN で開くか次の sync で消える。
  - 開き直したら、**ビルドが通るのを確かめてから保存**する（古いコードに合わせた entity を書き出す事故を防ぐ。[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。

### 10. 文書・スクリプトを編集する前にもロックと未チェックイン変更を確かめる（片側だけ確認・v43.00）
- md や py も Lore のロック対象で、ローカルでは書けてしまう。過去の記録・共有一覧・ルールを直す前に確かめる。
- 使えるコマンド: `lore lock query -P`（全ロックの一覧。`<パス> by <持ち主> on branch <ID>`）と `lore status --scan <パス>`（自分の未チェックイン変更。`M <パス>`）。**`lore lock query --path <パス>` は v43.00 で「unsupported lock query combination」、`lore lock status <パス>` は何も出さない。**
- 2 つを組み合わせた読み取り専用スクリプトにし、1 ファイル 1 行で `LOCKED <パス> by <持ち主>` / `DIRTY` / `CLEAN` / `MISSING` を返す。`LOCKED` が 1 つでもあれば終了コード 1。`CLEAN` のときだけ編集し、`DIRTY` は自分の作業の続きなら進めてよい。`LOCKED` なら記録の「ロック待ち」に書く。
- ロックの持ち主は日ごとに入れ替わる。作業計画は**その日の** `lore lock query -P` で組み直す。

### 11. 同期で巻き戻るのは Verse だけではない（片側だけ確認）
- 競合解決のあと、スクリプトとデータファイルの一部だけが前日の版に戻り、Verse・文書・記録は残っていた例がある。何が戻ったかは記録の「変更したファイル」一覧を 1 つずつ grep で確かめるしかなかった。
- 対策: 記録に変更ファイルの一覧と「確かめ方（grep の文字列）」を書き、同期・競合解決の後にその一覧を機械的に照合する。復旧は `CLEAN` を確かめてから同じ内容を入れ直し、変換スクリプトなら出力が変更前と同じことを確かめる。

### 12. 過去の時点へ戻す（自動バックアップ後の「Revert」）（片側だけ確認・v43.00）
- 自動バックアップが数分おきにコミット・push するので、`lore status` は「No tracked changes」のことが多い。UEFN の「変更を元に戻す」やファイル単位の `reset <ファイル>`（今のリビジョンへ戻す）では、**すでにコミットされた変更は戻らない**。過去のリビジョンの中身を書き戻す。
- 時点を選ぶ: `history --oneline <件数>`（番号とメッセージ）、`history <件数>`（日時は UTC）、`revision info <branch>@<番号> --delta`（そのリビジョンで変わったファイル）、`revision diff <branch>@<番号>`（その時点から今までの A/M/D。ディレクトリの行も混ざる）。
- 戻し方は 3 つ。実際に試したのは使い捨てのクローンのローカルブランチ（push なし）:
  | 方法 | コマンド | 結果 |
  |---|---|---|
  | ファイル単位で過去の中身へ（推奨） | `reset <パス> ... --revision <branch>@<番号>` | 変更は中身が戻る、その後に追加されたものは消える、削除されたものは戻る。ローカルの変更になるだけなので、確かめてから `stage` → `commit` → `push`（または自動バックアップに任せる）。やめるなら `reset <パス>` |
  | 特定のリビジョンだけ打ち消す | `revision revert <branch>@<番号> [--no-commit] [--message <m>]` | 打ち消しのコミットを自動で作る（ローカル）。`--no-commit` なら stage まで。`revision revert abort` で中止 |
  | その時点をまるごと最新にする | `sync <branch>@<番号>` → `revision restore "<メッセージ>"` | リモートの head を読むので、リモートに無いブランチでは失敗する。リモートへの影響を確かめていないので未検証 |
- 注意（実測）:
  - `--repository` を付けても、**相対パスは今の作業ディレクトリ基準**で解釈される。プロジェクト外から相対パスを渡すと「No files reset」で何もしない（エラーにならない）。プロジェクトで実行するか絶対パスを渡す。
  - ディレクトリを渡した `reset <ディレクトリ> --revision` はファイルを戻さない（「Reset 24 directories, 0 files」）。ファイルを列挙して渡す（`--targets <ファイル一覧>` も可）。
  - 書き戻したファイルは素の `status` に出ない。`status --scan <パス>` で `M` / `A` / `D` を確かめる。
  - 中身が同じ長さの書き換えを `stage` が拾わないことがあった。拾われないときは `dirty <パス>` で印を付けてから stage する。
  - `.uasset` / `.umap` は **UEFN を閉じてから**戻す。開いたままだとエディタが持っている古い状態の保存や自動バックアップで上書きされる。`.verse` は開いたままでも戻せるが、戻した後はビルドが通るのを確かめてから保存する（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。
  - `--offline` では番号指定（`<branch>@<番号>`）の解決や stage ができない（メタデータのキャッシュが無いクローン）。
- 一覧 → 確認 → 書き戻しを 1 本にしたスクリプトにしておくと速い: 「`revision diff` でファイルを列挙し、ディレクトリ行（他の行の親）を外し、パスで絞り、既定は表示だけ、`--apply` で `reset --revision`、`.uasset` / `.umap` を含むときは UEFN のプロセスを調べて止める」。

### 13. どの編集がどのファイルをチェックアウトするか（Scene Graph の entity とプレハブ）（確認済み（v43.00。MCP で編集 → 保存 → ファイルの更新時刻で計測））
- **まず確かめる設定: 「エンティティを外部ファイルとして保存」**（プロジェクト・レベルの設定）。オフのままだと、下の表のとおり、レベルのどの entity を触っても umap 1 つがチェックアウトされる。オンにすると、最上位の entity が 1 つずつ `Content/<レベル名>/<entity 名>.uasset` になり、子を足す・動かす・component を足すと書き換わるのはその最上位のファイルだけ（umap は変わらない。最上位を消したときは umap とアイランド設定も変わった）。チームで entity を触るプロジェクトでは最初にオンにし、まとまりごとに最上位の entity を分ける。

設定がオフのとき:

| 編集（MCP の後に保存） | 書き換わるファイル |
|---|---|
| レベルの entity を作る・子を足す・動かす・component を足す・消す（最上位でも子でも、どの entity でも） | `<レベル>.umap` と、アイランド設定の外部アクタ（`__ExternalActors__/...`） |
| entity からプレハブを作る | プレハブの `.uasset`（新規）、umap、アイランド設定 |
| **プレハブの中身**を編集 → `ApplyPrefabEdits` | **プレハブの `.uasset` だけ**（インスタンスを置いたレベルは変わらない） |
| レベルに置いたインスタンスを動かす・消す | umap、アイランド設定 |
- 設定がオフだと、レベルに置いた entity は全部レベルの umap の中（`PersistentLevel.LevelEntity` の下）に入る。最上位の entity に分けても別ファイルにはならない。
- 設定をオンにできないとき、または再利用したいまとまりは、まとまりごとにプレハブにして、レベルにはインスタンスだけを置く。中身の編集はプレハブの中で行う（MCP なら `PrefabToolset.GetPrefab` の `rootEntity` の下を `EntityToolset` で編集し、`ApplyPrefabEdits`）。保存も、全部ではなくそのプレハブだけを保存する（エディターの Python の `EditorAssetLibrary.save_asset(<パス>, only_if_is_dirty=True)`）。
- 悪い依存: umap を保存するたびにアイランド設定の外部アクタも書き換わる（dirty の一覧には出ない）。レベルの entity を 1 つ触るとアイランド設定までロックされる。
- 測り方: 使い捨ての entity で「操作 → 保存 → `Content` 以下のファイルの更新時刻と大きさを比べる」を操作ごとに繰り返す。`EditorLoadingAndSavingUtils.get_dirty_content_packages()` / `get_dirty_map_packages()` も併せて見る（新しい外部パッケージは保存するまで一覧に出ないことがある）。
- 未検証: インスタンスに上書き（overrides）があるときに、プレハブの編集で umap が dirty になるか。

### 14. 旧リビジョンのファイルを取り出す（片側だけ確認・v43.10）
- エディタを開いたままだと `lore reset --revision` は返ってこない。`lore file history <ファイル>` でアドレスを調べ、`lore file write --address <addr> --output <パス>` で取り出す。
- 開いているアセットへの上書きは、パッケージを外してから（[UefnPythonBasics](UefnPythonBasics.md)）。チェックイン済みの最新版が壊れていたとき（メッシュが壊れていたなど）は、旧版をローカルで差し替え、作業の終わりか担当への依頼で元に戻す。
- テスト値が入った経緯もファイル履歴と旧版の比較で追える（手入力の値がそのままチェックインに入っていた）。

### 15. 1 つの外部ファイルに entity が集まると、触るたびにチェックインへ混ざる（片側だけ確認・v43.10）
- 最上位の entity の外部ファイル 1 つに多数の entity・component が入っていて、どれを触っても同じファイルが変わった。テスト用の値が混ざる、Verse の component に欄（実行時用の `var` でも）を足すと、それを使う entity のファイルが保存し直しになる、が原因。
- 対策: テスト値はレベルの外で変える。子 entity を別ファイルに分ける。UEFN の「[自動バックアップ]」は個人ブランチへのコミットで、main へのチェックインではない（9）。

### 16. 同期の競合を解く（片側だけ確認・v43.10）
- 競合は作業フォルダに `<<<<<<<` のマーカーと `*~base` / `*~mine` / `*~theirs` を残す。直したら `lore stage merge <パス>` で解決扱いにする（ふつうの `stage` ではない）。解決してもコミットまで `lore status` の「Changes in conflict」に Pending merge として残るのが既定の挙動。残骸ファイルは手で消し、Content 全体でマーカーが 0 件かを grep してから、人にコミットを頼む。
```
lore status --scan
lore stage merge <解決したパス...>
find Content \( -name "*~base" -o -name "*~mine" -o -name "*~theirs" \) -delete
grep -rl "^<<<<<<< \|^>>>>>>> " Content --include=*.verse --include=*.md
```
- 種類ごとに解く: (1) 両方が直したコードは両方の意図を残し、相手の新しいコードがこちらの改名前の名前を使っていないかを型チェックで拾う。(2) 片方が移動・片方が追記した文書は、項目が多い方を土台に差分を移動先へ差し込む。(3) 生成物（lint の結果・依存表）は生成し直し、再生成できない日付つきの控えだけ相手の版を採る。
- こちらが構造を変えた（リファクタ）後に相手が古い構造へ変更を入れたら、ハンクを機械的に選ばず、こちらの版を基準に相手の「意図」を新しい置き場所へ 1 か所で入れ直す。競合しない部分は lore がマージ済みなので、移植が要るのは競合したハンクだけ。

### 17. 他の人のロックを外すのは、今回触ったファイルだけ（片側だけ確認・v43.10）
- チェックアウトのエラーで許可を得ても、`lore lock release --force` で外すのは自分が触ったファイルだけにする。ほかのロックは担当の作業とぶつかるので触らない。

### 18. 追加の注意（片側だけ確認・v43.10〜v43.12）
- **Lore の GUI で競合を解消すると、相手側の記録が消えることがある**。画面解消で 複数の変更履歴ファイルが「自分の側」だけになり、相手の記録が消えた。取り込み元の版から取り出して書き戻した。解消後は `<<<<<<<` の残りと、両方の記録の有無を確認する。競合は「両方残す」を基本にし、相手の新しい仕様（決定）を優先して、こちらの形に合わせて入れ直す。
- **UEFN の Resolve Conflicts の画面は、.md / .json を選んだ側で丸ごと上書きする**（再現した）。`.verse` は競合マーカーを消せば解決済みと自動で認識するが、.md / .json（変更履歴・lint の生成物など）は左（自分）/右（相手）の選択になり、手でマージした内容が選んだ側で上書きされて相手の記録が消える。マージした版を退避しておき、画面での解決が終わってから置き直す（生成物は生成し直す）。相手が削除したファイルで自分の側を選ぶとファイルが復活し、参照先が無くてビルドが壊れた。削除は相手の側を選ぶ。
- 大量のコメント・マーカー削除は、他人が編集中のファイルで同じ行が衝突し続ける。そのようなファイルでは消さず残す運用にする。
- 競合マーカー（`<<<<<<< ours` / `>>>>>>> theirs`）がファイルに残るとビルドできない。相手が呼び出し側まで直した版（theirs）があれば、それを採り、こちらの修正は捨ててよい。競合時の写しは控えに取る（ただし控え自体が遅れて終わったコピーで上書きされて元の版でなくなる事故があった。元の版はサーバーの履歴を信用する）。設計が衝突したときはユーザーに聞いて決め、こちらが入れた部分は別のバックアップ記録へ移す。
- 他人がロック中のファイルには書かない。変更内容は記録の「ロック待ち」の節に書いておく。並行セッションが編集中のファイルは直さず報告する。
- チェックインが止まる原因（他者のチェックアウト、World Partition 検証、未登録ファイル）は [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)。component が丸ごと消えた entity が届く事故は [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)。
- UEFN のアセットの保存先が他人のロックで読み取り専用のとき、MCP の保存は成功を返しても変更は黙って元に戻る（[McpWriteVerification](McpWriteVerification.md) の 8）。

### 19. 起動時の「Serial size mismatch」で落ちる（他の人の環境だけ）の切り分け（片側だけ確認（v43.00））
- 症状: `LinkerLoad.cpp` の Fatal error、`<レベル内 entity>: <クラス名>_C ...: Serial size mismatch: Got N, Expected N+4`。prefab のインスタンス（Verse component を含む）を読むときに、ファイル上の長さと今の定義で読める長さが合わない。
- まずリポジトリ側が整合しているかを、落ちていない環境で確かめる: 該当パッケージ・prefab・その Verse ファイルの `lore file history`（最終変更と対応バージョン）と `lore file hash`。整合していて自分の環境で読めるなら、原因は落ちている人のローカル（古い Verse コンパイル結果のキャッシュ `VerseSnapshot`、途中で止まった同期、ローカル変更、UEFN の版違い）。
- 4 バイトのずれは「フィールド 1 つ分」の典型。Verse component の @editable を変えたのにパッケージを再保存していない、またはその逆の片方だけ同期、が起きやすい。
- 対処を人に渡すときはスクリプトにする: 診断（版 / `lore status` / ハッシュ比較 / キャッシュの有無）と修復（ずれたファイルだけ `lore file reset`、キャッシュは消さず改名）を分け、全体リセットは確認付きの別スイッチにする。

## アンチパターン
- 「エンティティを外部ファイルとして保存」がオフのまま entity の編集を分担する（全部同じ umap に入り、1 人が触ると全体がロックされる）。
- 自動バックアップされた変更を `reset <ファイル>` や UEFN の「元に戻す」で戻そうとする（今のリビジョン＝変更後に戻るだけ。`--revision` で過去の番号を指定する）。
- `.uplugin` / `.uefnproject` が「勝手に変わる」のをビルドのせいだと思い、巻き戻しを繰り返す（差分を見て Verse パスのアカウント差を疑う）。
- 実験的機能のフラグが入った `.uefnproject` を巻き戻す（Scene Graph 実験機能・カスタムインベントリ・Python / Toolsets が落ちて、Verse がビルドできなくなる。巻き戻すなら設定を入れ直してからビルド）。
- ロック確認なしに MCP で一括書き込みする。
- クローンして出たビルドエラーをコードの問題だと思って直し始める（先に `lore branch list` / `status` で、掴んだブランチとリビジョンを疑う）。
- UEFN を開いたまま `sync` / `branch merge` する（自動バックアップが余計な personal ブランチを作る）。
- チェックアウト失敗を無視してローカル保存を続ける。
- 過去の記録や共有一覧を、ロックと未チェックイン変更を見ずに書き換える（md も Lore の対象）。
- `lore lock query --path` が使えないからといってロック確認を省く（`-P` の全件から grep する）。
- リビジョン管理されていないプロジェクトで AI にファイル削除をさせる。

## 関連
- [McpWriteVerification](McpWriteVerification.md)、[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)、[CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)、[StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)
