# リビジョン管理（Lore）と AI 作業の注意点

> 要約: Loreを使うチーム開発でAIに変更させたら、書き込みが取り消された、変更が消えた、クローンが古い、とならないための注意をまとめました。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」。実機・CLI の観察。20 は公式ドキュメントだけ）

## こんな事故が起きます
他の人がチェックアウト中のパッケージにMCPで書くと、エディタが少し後に書き込みを取り消して（`Undo Set Property`）、ダイアログで止まります。その間は、MCP全体が応答しません。

チェックアウトに失敗したままローカルに保存すると、同期の競合解決でこちらの変更が消えます。同期の直後やビルド前の保存で、entityのVerse componentが全部外れる事故もあります（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。

それと、MCPの破壊系ツールには、Undoの保証がありません。

## 場面ごとの注意

### 1. 変更前
変更系のスクリプトや破壊系のMCPツールを使う前に、チェックインしておきます（プロジェクトの外への退避でもOKです）。

次に、`lore lock query`で対象のロックを確認してください。他の人がロック中なら書かないでください。子entityを追加すると親entityのパッケージが書き換わるので、そこも注意です。

CLIは、Fortniteのインストール先の`FortniteGame\Binaries\Win64\lore.exe`にあります（PATHにはありません）。プロジェクトのフォルダで`lore status`や`lore lock query`が使えます。

`lock query`は`<相対パス> by <ユーザー ID> on branch <ID>`の形で1行ずつ返り、自分のIDは`.lore/config.toml`の`identity`です。ロックはパッケージ単位で、entityは`Content/<Proj>/<entity 名>.uasset`、デバイスは`Content/__ExternalActors__/...`です。Verseやmdもロックの対象です。

ただし、ロック中でもローカルのファイルは書けてしまいます（Verseやmd）。その変更はチェックインのときに競合します。ロック中のVerseを直したいときは、変更内容をTodoに残して、ロックを持つ人に渡しましょう。

UMGなどをMCPで触る前は、`is_dirty=false`を確認して、`.uasset`をリビジョン管理外のフォルダへ退避してください。

### 2. 変更中
書き込んだらすぐ読み戻して、1.5〜2秒後にもう一度読み戻します。これでチェックアウトの取り消しに気づけます（[McpWriteVerification](McpWriteVerification.md)）。ログに「チェックアウトできません」が出たら、保存せずに人に知らせてください。

### 3. 同期後
同期したら、Verseをビルドして、成功してから保存します。競合解決で自分の変更が消えた場合は、最新版に同じ変更を付け直して、両方入った版をすぐチェックインしましょう。

### 4. 無視設定
`.loreignore`で、`Intermediate`と`Saved`、Content下の作業用画像（pngなど）を除外しておきます。

### 5. 履歴をレビューに使う
`lore file history`や`lore diff --source --target -U 0`を使うと、人の変更を抜き出せます。

### 6. v43の変化
v43.00で、LoreにVS Codeでの.verse / .uefnprojectの差分表示と自動バックアップが入り、VS Code拡張の名前が`Lore.visx`になりました。自前の差分表示やバックアップの手順と重複していないか、拡張名を参照する設定がないかを見直してください。v43以降で変わった可能性があり、ここは未検証です。

### 7. `.uplugin` / `.uefnproject`が常にチェックアウト状態になり、巻き戻してもすぐ戻る
原因はビルドの回数ではなく、Verseパスのアカウント差です。`.uefnproject`の`bSuppressAutomaticVersePathAssignment`が`false`だと、UEFNはプロジェクトを開くたびに書き換えます。対象は`.uplugin`の`VersePath`と`.uefnproject`の`projectVersePath`で、ログイン中のアカウントのVerseパスになります。

そのため、別アカウントの環境が交互に開くと、depotと手元で1行だけ違う状態が続きます。巻き戻しても、開き直すと戻ってしまいます。

`lore diff <ファイル>`でdepotとの差分を見て、`VersePath` / `projectVersePath`の1行だけなら、このパターンです。

直し方は、まずどのアカウントのVerseパスを正とするかを決めます。公開やdigestのパスに影響するので、運用する側のアカウントにしてください。その環境で`bSuppressAutomaticVersePathAssignment`を`true`にして、2ファイルをサブミットします。以降は、どのアカウントで開いても書き換わりません。

ちなみに、Verseパスにアカウント名が入るのは仕様なので、避けられません。

UEFNのウィンドウからサブミットできないときは、同梱のCLIからできます。UEFNを開いたままで大丈夫ですが、`lore lock status <ファイル>`でロックがないことを確認してからにしてください。

```
lore.exe --repository <プロジェクトのフォルダ> -P status
lore.exe --repository <プロジェクトのフォルダ> -P diff <ファイル>
lore.exe --repository <プロジェクトのフォルダ> -P stage <ファイル> ...
lore.exe --repository <プロジェクトのフォルダ> -P commit "<メッセージ>"
lore.exe --repository <プロジェクトのフォルダ> -P push
```

`-P`はページャを無効にする指定です。`stage`から`commit`まではローカル（`Local branch is ahead of remote`）で、`push`でリモートに入ります。`--dry-run`で確かめられます。`reset <ファイル>`はdepotの内容に戻します。

### 8. Gitと併用する
Loreを正としたまま、配布やバックアップ用にGitも持つ場合の話です。`.gitignore`は`.loreignore`と同じ除外に`.lore/`を足します。

`.gitattributes`では、`*.uasset` `*.umap` `*.png`を`binary`にします。`.uplugin` `.uefnproject` `.verse` `.md`は`text eol=lf`です。UEFNはLFで書きます。後からCRLFに書き直すこともありますが、Gitは差分として扱いません。

ただし、公式ドキュメント（https://dev.epicgames.com/documentation/fortnite/lore-version-control-best-practices-in-unreal-editor-for-fortnite）には「Do not enable multiple version control methods outside of Lore」とあります。Lore以外のバージョン管理方式を複数有効にしないように、という内容です（このページはGitに触れていません）。

Gitの`core.autocrlf`はoffのままにして、`git ls-files --eol`でインデックスにCRLFがないことを確かめてください。Pythonでテキストを書くときは`newline=''`にします。`Content/Collections`や`Content/Developers`は空フォルダなので、Gitに載らないのが正常です。

### 9. 新しいクローンが古いコードになる（UEFNの自動バックアップはpersonalブランチに積まれる）
別のフォルダにクローンしたら、Verseのビルドエラーが大量に出ることがあります。中身を見ると数版前のAPI（前のバージョンで消えた関数名など）を呼んでいて、`.uefnproject`の`compatibilityVersion`も古くなっています。UEFNのログの最後に`Rollback failed / unavailable`が出ることもあります。

原因は、UEFNの「自動バックアップ」です。作業中のファイルを`<親ブランチ名>-<32 桁の hash>`というpersonalブランチにコミットしてpushします（`lore branch info`で`Category: personal`、`Parent: main at <hash>`）。

リビジョン管理ウィンドウからの普通のチェックインもこのブランチに積まれて、`main`は分岐点のまま動きません。クローン時の既定は`main`なので、古い分岐点の内容をつかんでしまうわけです。

切り分けは、読むだけのコマンドでできます。

```
lore.exe --repository <クローン> -P branch list              # Remote branches に main-<hash> が無いか
lore.exe --repository <クローン> -P branch info <main-hash>  # Category / Parent / Created
lore.exe --repository <クローン> -P status                   # 今のブランチとリビジョン
```

クローン側を最新にするには、UEFNを閉じてから`sync --reset <main-hash>@LATEST`します。`--reset`は、ローカルで変わっているファイル（古い内容の`.uplugin` / `.uefnproject`など）を捨てて合わせます。syncはそのブランチへ乗り換えるので、以後は`status`のブランチが変わります。

正式な`main`にしたい場合、分岐点から`main`が動いていなければ、衝突なしで取り込めます。

取り込む前に、差分を見ておきます（読むだけです）。`branch diff <target> [--source <source>]`は、「sourceの最新が共通祖先から変えたもののうち、target側にないもの」を出します。sourceを省くと今いるブランチになります。personalから`main`に何が入るかは、`main`にいる状態で次のように見ます。

```
lore.exe --repository <クローン> -P --remote branch diff main --source <main-hash>
```

`Found 0 changes`で、`base`と`source`のリビジョンが同じなら、そのブランチは取り込み済みです（archiveして大丈夫です）。`Found N conflicts`は、`main`側でも変わったファイルです（古い`.uefnproject`だけの自動バックアップなど）。

取り込みは次の通りです。

```
lore.exe --repository <クローン> -P branch switch main
lore.exe --repository <クローン> -P branch merge <main-hash>
lore.exe --repository <クローン> -P push
```

以後は`main`で作業してチェックインします。役目を終えたpersonalブランチは、`branch archive <main-hash>`で一覧から消せます（履歴は残ります）。UEFNのウィンドウに同じ「mainにマージ」があるかは、v43.12ではまだ確認していません。

注意点も3つあります。

- syncやmergeは作業ツリーを入れ替えるので、UEFNは閉じてから実行してください。開いたままだと、古い状態を読んでいるエディターが、自動バックアップで新しいpersonalブランチをもう1本作ります（古い`.uplugin` / `.uefnproject`だけが入った`[自動バックアップ] 2 変更`のリビジョンです）。できてしまったら、`revision info <branch>@LATEST`で中身を確かめてarchiveします。
- sync直後の`status`に「Local branch is behind remote」と出ても、リビジョン番号と差分が一致していれば大丈夫です。ローカルのブランチ記録が追いついていないだけで、UEFNで開くか次のsyncで消えます。
- 開き直したら、ビルドが通るのを確かめてから保存してください。古いコードに合わせたentityを書き出す事故を防ぐためです（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。

### 10. 文書・スクリプトを編集する前にもロックと未チェックイン変更を確かめる
mdやpyもLoreのロック対象ですが、ローカルでは書けてしまいます。過去の記録・共有一覧・ルールを直す前に、確かめましょう。

使えるのは、`lore lock query -P`（全ロックの一覧で、`<パス> by <持ち主> on branch <ID>`の形です）と、`lore status --scan <パス>`（自分の未チェックイン変更で、`M <パス>`と出ます）です。`lore lock query --path <パス>`はv43.00だと「unsupported lock query combination」となり、`lore lock status <パス>`は何も出しません。

この2つを組み合わせた読み取り専用のスクリプトを作って、1ファイル1行で`LOCKED <パス> by <持ち主>` / `DIRTY` / `CLEAN` / `MISSING`を返すようにします。`LOCKED`が1つでもあれば終了コード1です。

編集するのは`CLEAN`のときだけにします。`DIRTY`は自分の作業の続きなら進めて大丈夫で、`LOCKED`なら記録の「ロック待ち」に書きます。ロックの持ち主は日ごとに入れ替わるので、作業計画はその日の`lore lock query -P`で組み直してください。

### 11. 同期で巻き戻るのはVerseだけではない
競合解決のあと、スクリプトとデータファイルの一部だけが前日の版に戻り、Verse・文書・記録は残っていた例があります。何が戻ったかは、記録の「変更したファイル」一覧を1つずつgrepで確かめるしかありませんでした。

対策として、記録に変更ファイルの一覧と「確かめ方（grepの文字列）」を書いておきます。同期や競合解決の後に、その一覧を機械的に照合してください。

復旧するときは、`CLEAN`を確かめてから同じ内容を入れ直します。変換スクリプトなら、出力が変更前と同じことも確かめてください。

### 12. 過去の時点へ戻す（自動バックアップ後の「Revert」）
自動バックアップが数分おきにコミットとpushをするので、`lore status`は「No tracked changes」のことが多いです。UEFNの「変更を元に戻す」や`reset <ファイル>`は今のリビジョンに戻すだけなので、コミット済みの変更は戻りません。過去のリビジョンの中身を書き戻してください。

時点を選ぶときは、次のコマンドを使います。

| コマンド | わかること |
|---|---|
| `history --oneline <件数>` | 番号とメッセージ |
| `history <件数>` | 日時（UTC） |
| `revision info <branch>@<番号> --delta` | そのリビジョンで変わったファイル |
| `revision diff <branch>@<番号>` | その時点から今までのA/M/D（ディレクトリの行も混ざります） |

戻し方は3つです。実際に試したのは、使い捨てのクローンのローカルブランチです（pushなし）。

| 方法 | コマンド | 結果 |
|---|---|---|
| ファイル単位で過去の中身へ（推奨） | `reset <パス> ... --revision <branch>@<番号>` | 変更は中身が戻り、その後に追加されたものは消え、削除されたものは戻ります。ローカルの変更になるだけなので、確かめてから`stage` → `commit` → `push`します（自動バックアップに任せても大丈夫です）。やめるなら`reset <パス>`です |
| 特定のリビジョンだけ打ち消す | `revision revert <branch>@<番号> [--no-commit] [--message <m>]` | 打ち消しのコミットを自動で作ります（ローカル）。`--no-commit`ならstageまでです。`revision revert abort`で中止します |
| その時点をまるごと最新にする | `sync <branch>@<番号>` → `revision restore "<メッセージ>"` | リモートのheadを読むので、リモートに無いブランチでは失敗します。リモートへの影響は確かめていないので未検証です |

実際にはまったのは、次の点です。

- `--repository`を付けても、相対パスは今の作業ディレクトリ基準で解釈されます。プロジェクトの外から相対パスを渡すと、エラーにならず「No files reset」となって何もしません。プロジェクトで実行するか、絶対パスを渡してください。
- `reset <ディレクトリ> --revision`はファイルを戻しません（「Reset 24 directories, 0 files」）。ファイルを列挙して渡します（`--targets <ファイル一覧>`も使えます）。
- 書き戻したファイルは、素の`status`に出ません。`status --scan <パス>`で`M` / `A` / `D`を確かめます。
- 中身が同じ長さの書き換えを、`stage`が拾わないことがありました。そのときは`dirty <パス>`で印を付けてからstageします。
- `.uasset` / `.umap`はUEFNを閉じてから戻してください。開いたままだと、エディタが持つ古い状態の保存や自動バックアップで上書きされます。`.verse`は開いたままでも戻せますが、ビルドが通るのを確かめてから保存します（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。
- `--offline`では、番号指定（`<branch>@<番号>`）の解決やstageができません（メタデータのキャッシュがないクローンの場合です）。

一覧、確認、書き戻しを1本のスクリプトにしておくと速いです。`revision diff`でファイルを列挙して、ディレクトリ行（他の行の親）を外し、パスで絞ります。既定は表示だけにして、`--apply`で`reset --revision`し、`.uasset` / `.umap`を含むときはUEFNのプロセスを調べて止める、という形です。

### 13. どの編集がどのファイルをチェックアウトするか（Scene Graphのentityとプレハブ）
まず確かめたい設定が「エンティティを外部ファイルとして保存」です（プロジェクト・レベルの設定）。オフのままだと、レベルのどのentityを触ってもumap1つがチェックアウトされます。

オンにすると、最上位のentityが1つずつ`Content/<レベル名>/<entity 名>.uasset`になります。子を足す・動かす・componentを足すときに書き換わるのは、その最上位のファイルだけで、umapは変わりません（最上位を消したときは、umapとアイランド設定も変わりました）。チームでentityを触るなら最初にオンにして、まとまりごとに最上位のentityを分けましょう。

設定がオフのときは、こうなります。

| 編集（MCPの後に保存） | 書き換わるファイル |
|---|---|
| レベルのentityを作る・子を足す・動かす・componentを足す・消す（最上位でも子でも、どのentityでも） | `<レベル>.umap`と、アイランド設定の外部アクタ（`__ExternalActors__/...`） |
| entityからプレハブを作る | プレハブの`.uasset`（新規）、umap、アイランド設定 |
| **プレハブの中身**を編集 → `ApplyPrefabEdits` | **プレハブの`.uasset`だけ**（インスタンスを置いたレベルは変わりません） |
| レベルに置いたインスタンスを動かす・消す | umap、アイランド設定 |

オフだと、レベルに置いたentityは全部レベルのumapの中（`PersistentLevel.LevelEntity`の下）に入ります。最上位のentityに分けても、別ファイルにはなりません。

設定をオンにできないときや、再利用したいまとまりは、プレハブにしてレベルにはインスタンスだけを置きます。中身の編集はプレハブの中で行います（MCPなら`PrefabToolset.GetPrefab`の`rootEntity`の下を`EntityToolset`で編集して、`ApplyPrefabEdits`します）。

保存も、全部ではなくそのプレハブだけにしてください（エディターのPythonの`EditorAssetLibrary.save_asset(<パス>, only_if_is_dirty=True)`）。

困ったことに、umapを保存するたびにアイランド設定の外部アクタも書き換わります（dirtyの一覧には出ません）。レベルのentityを1つ触ると、アイランド設定までロックされます。

調べるときは、使い捨てのentityで「操作 → 保存 → `Content`以下のファイルの更新時刻と大きさを比べる」を操作ごとに繰り返します。`EditorLoadingAndSavingUtils.get_dirty_content_packages()` / `get_dirty_map_packages()`も一緒に見てください（新しい外部パッケージは、保存するまで一覧に出ないことがあります）。

なお、インスタンスに上書き（overrides）があるときに、プレハブの編集でumapがdirtyになるかは、まだ確認していません。

### 14. 旧リビジョンのファイルを取り出す
エディタを開いたままだと、`lore reset --revision`は返ってきません。`lore file history <ファイル>`でアドレスを調べて、`lore file write --address <addr> --output <パス>`で取り出してください。

開いているアセットへの上書きは、パッケージを外してから行います（[UefnPythonBasics](UefnPythonBasics.md)）。チェックイン済みの最新版が壊れていたとき（メッシュの破損など）は、旧版をローカルで差し替えます。作業の終わりか、担当への依頼で元に戻してください。

テスト値が入った経緯も、ファイル履歴と旧版の比較で追えます（手入力の値が、そのままチェックインに入っていました）。

### 15. 1つの外部ファイルにentityが集まると、触るたびにチェックインへ混ざる
最上位のentityの外部ファイル1つに多数のentityとcomponentが入っていて、どれを触っても同じファイルが変わりました。テスト用の値が混ざる原因になります。また、Verseのcomponentに欄（実行時用の`var`でも）を足すと、それを使うentityのファイルが保存し直しになります。

対策は、テスト値はレベルの外で変えて、子entityを別ファイルに分けることです。ちなみに、UEFNの「[自動バックアップ]」は個人ブランチへのコミットで、mainへのチェックインではありません（9）。

### 16. 同期の競合を解く
競合すると、作業フォルダに`<<<<<<<`のマーカーと`*~base` / `*~mine` / `*~theirs`が残ります。直したら、普通の`stage`ではなく`lore stage merge <パス>`で解決扱いにします。

解決しても、コミットするまで`lore status`の「Changes in conflict」にPending mergeとして残るのが、既定の動きです。残骸ファイルは手で消して、Content全体でマーカーが0件かをgrepしてから、人にコミットを頼んでください。

```
lore status --scan
lore stage merge <解決したパス...>
find Content \( -name "*~base" -o -name "*~mine" -o -name "*~theirs" \) -delete
grep -rl "^<<<<<<< \|^>>>>>>> " Content --include=*.verse --include=*.md
```

解き方は種類ごとに違います。

1. 両方が直したコードは、両方の意図を残します。相手の新しいコードがこちらの改名前の名前を使っていないかは、型チェックで拾います。
2. 片方が移動して片方が追記した文書は、項目が多い方を土台にして、差分を移動先へ差し込みます。
3. 生成物（lintの結果・依存表）は生成し直します。再生成できない日付つきの控えだけ、相手の版を採ります。

こちらがリファクタで構造を変えた後に、相手が古い構造へ変更を入れた場合もあります。そのときはハンクを機械的に選ばず、こちらの版を基準に、相手の「意図」を新しい置き場所へ1か所で入れ直してください。競合しない部分はloreがマージ済みなので、移植が要るのは競合したハンクだけです。

### 17. 他の人のロックを外すのは、今回触ったファイルだけ
チェックアウトのエラーで許可をもらえても、`lore lock release --force`で外すのは自分が触ったファイルだけにしてください。ほかのロックは担当の作業とぶつかるので、触らないでください。

### 18. 追加の注意
LoreのGUIで競合を解消すると、相手側の記録が消えることがあります。画面で解消したら複数の変更履歴ファイルが「自分の側」だけになり、取り込み元の版から取り出して書き戻しました。

解消した後は、`<<<<<<<`の残りと、両方の記録があるかを確認してください。競合は「両方残す」を基本にして、相手の新しい仕様（決定）を優先し、こちらの形に合わせて入れ直します。

UEFNのResolve Conflictsの画面は、.md / .jsonを選んだ側で丸ごと上書きします（再現しました）。`.verse`は競合マーカーを消せば、解決済みと自動で認識してくれます。

一方、.md / .json（変更履歴やlintの生成物など）は左（自分）か右（相手）の選択になります。手でマージした内容が選んだ側で上書きされて、相手の記録が消えるんです。マージした版は退避しておいて、画面での解決が終わってから置き直してください（生成物は生成し直します）。

相手が削除したファイルで自分の側を選ぶと、ファイルが復活して、参照先がないのでビルドが壊れました。削除は相手の側を選びます。

大量のコメントやマーカーの削除は、他の人が編集中のファイルだと、同じ行が衝突し続けます。そういうファイルは、消さずに残す運用にします。

競合マーカー（`<<<<<<< ours` / `>>>>>>> theirs`）がファイルに残ると、ビルドできません。相手が呼び出し側まで直した版（theirs）があれば、それを採って、こちらの修正は捨てて大丈夫です。

競合時の写しは控えに取っておきます。ただ、控えが遅れて終わったコピーで上書きされて、元の版でなくなる事故もありました。元の版は、サーバーの履歴を信用してください。

設計が衝突したときは、ユーザーに聞いて決めます。こちらが入れた部分は、別のバックアップ記録へ移します。

他の人がロック中のファイルには書かないで、変更内容を記録の「ロック待ち」の節に書いておきます。並行セッションが編集中のファイルは、直さずに報告します。

チェックインが止まる原因（他の人のチェックアウト、World Partitionの検証、未登録ファイル）は、[CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)を見てください。componentが丸ごと消えたentityが届く事故は、[StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)にあります。

UEFNのアセットの保存先が他の人のロックで読み取り専用だと、MCPの保存が成功を返しても、変更は黙って元に戻ります（[McpWriteVerification](McpWriteVerification.md)の8）。

### 19. 起動時の「Serial size mismatch」で落ちる（他の人の環境だけ）の切り分け
他の人の環境だけ、`LinkerLoad.cpp`のFatal errorで落ちることがあります。`<レベル内 entity>: <クラス名>_C ...: Serial size mismatch: Got N, Expected N+4`という内容です。prefabのインスタンス（Verse componentを含む）を読むときに、ファイル上の長さと、今の定義で読める長さが合っていません。

まずは、落ちていない環境で、リポジトリ側が整合しているかを確かめます。該当のパッケージ・prefab・Verseファイルの`lore file history`（最終変更と対応バージョン）と`lore file hash`を見てください。

整合していて自分の環境で読めるなら、原因は落ちている人のローカルにあります。古いVerseコンパイル結果のキャッシュ（`VerseSnapshot`）、途中で止まった同期、ローカル変更、UEFNの版違いなどです。

4バイトのずれは、「フィールド1つ分」の典型です。Verse componentの@editableを変えたのにパッケージを保存し直していない、またはその逆の片方だけ同期した、が起きやすいです。

対処を人に渡すときは、スクリプトにしましょう。診断（版 / `lore status` / ハッシュ比較 / キャッシュの有無）と修復を分けます。修復は、ずれたファイルだけ`lore file reset`して、キャッシュは消さずに改名します。全体リセットは、確認付きの別スイッチにします。

### 20. 公式ドキュメントのLoreの説明
バージョン管理つきの新規プロジェクトでは、自動チェックアウトと自動取り消し（別の箇所ではAuto Revert）が既定でオンです。変更したアセットを自動でチェックアウトして、失敗したら変更を取り消して警告します。

対象は、他の人がチェックアウト中のアセットと、最新に同期していないアセットへの変更です。初回は警告のダイアログ、以降はトーストで知らせます。オフにすると競合が増えます。

同期やコミットで出る競合は、次の3つです。

- Not at Latest（古い版への変更）。選べるのは、最新を取って自分の変更を捨てることだけです。
- チェックアウト中のアセットへの変更。個別にリバートして再試行します。
- 同名・同パスの新規アセット。後からコミットした側がエラーになるので、名前かパスを変えます。

Conflict Resolutionタブで解くのは、次のような競合です。オフライン作業の変更、Auto Checkoutをオフにして同期もコミットもせず作業した変更、エクスプローラーからプロジェクトのファイルを触った変更、2人が同じVerseを編集した変更です。

All Current / All Incomingか個別に選んで、Reload level to previewで見比べ、Resolve Conflictで新しい版にします。Verseの競合はサムネイルに出ないので、Resolve in VS Code（3方向マージ）で解いてください。

Branch Historyタブ（Revision Control > View Branch History）では、版の一覧・日付の絞り込み・競合の件数が見られます。Rewind to Revisionで過去の版へ戻り、Restore as Latest（理由を書きます）でそれを最新の版にします。

間の版は灰色になりますが、同期すれば戻れます。古い版へ同期する前に、依存関係を見てください（他のアセットの変更を巻き戻すことがあります）。

Loreが履歴を持つのはUE形式のファイルだけで、BlenderやPhotoshopなど他のソフトの元ファイルは対象外です。コミットのダイアログで項目を個別にリバートできて、Keep Files Checked Outでコミット後もチェックアウトを保てます。

公式のベストプラクティスは、次の通りです。

- 新規プロジェクトでは必ずLoreをオンにして、開いたら最初にSyncします。
- こまめにコミットします。
- 複数のバージョン管理やバックアップ方式を併用しません。
- 全アセットをチェックアウトせず、変更する予定の範囲を先にチェックアウトします。
- 担当と優先順位をチームで決めます。
- オフラインで作業するなら、先にチェックアウトして、戻ったらすぐ同期・コミットします。

「併用しない」は、8のGit併用と関係します。どちらが正かわからなくなる状態を避けたいので、併用するなら正はLoreの1つに決めてください。

出典: https://dev.epicgames.com/documentation/fortnite/lore-version-control-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/lore-version-control-best-practices-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/conflicts-in-lore-version-control-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/version-history-and-conflict-resolution-in-unreal-editor-for-fortnite

## やりがちな失敗
- 「エンティティを外部ファイルとして保存」がオフのまま、entityの編集を分担する（全部同じumapに入り、1人が触ると全体がロックされます）。
- 自動バックアップされた変更を、`reset <ファイル>`やUEFNの「元に戻す」で戻そうとする（今のリビジョン＝変更後に戻るだけです。`--revision`で過去の番号を指定します）。
- `.uplugin` / `.uefnproject`が「勝手に変わる」のをビルドのせいだと思い、巻き戻しを繰り返す（差分を見て、Verseパスのアカウント差を疑います）。
- 実験的機能のフラグが入った`.uefnproject`を巻き戻す（Scene Graph実験機能・カスタムインベントリ・Python / Toolsetsが落ちて、Verseがビルドできなくなります。巻き戻すなら、設定を入れ直してからビルドします）。
- ロックを確認せずに、MCPで一括書き込みする。
- クローンで出たビルドエラーをコードの問題だと思って直し始める（先に`lore branch list`や`status`で、つかんだブランチとリビジョンを疑います）。
- UEFNを開いたまま`sync` / `branch merge`する（自動バックアップが余計なpersonalブランチを作ります）。
- チェックアウトの失敗を無視して、ローカル保存を続ける。
- 過去の記録や共有一覧を、ロックと未チェックイン変更を見ずに書き換える（mdもLoreの対象です）。
- `lore lock query --path`が使えないからと、ロック確認を省く（`-P`の全件からgrepします）。
- リビジョン管理されていないプロジェクトで、AIにファイル削除をさせる。

## 確認したこと
このページは実機とCLIの観察が中心です。

- 確認済み（v43.00。MCPで編集 → 保存 → ファイルの更新時刻で計測）: 13の、どの編集がどのファイルを書き換えるか。
- 片側だけ確認（v43.00）: 1のCLIの場所と出力、7、9（差分の見方も含む）、10、12、19。
- 片側だけ確認（v43.10）: 14、15、16、17。
- 片側だけ確認（v43.10〜v43.12）: 18の内容。
- 片側だけ確認: 11の、Verse以外も巻き戻った例。
- 公式ドキュメントだけ: 20。
- 未検証: 6の見直し点、UEFNのウィンドウに「mainにマージ」があるか（v43.12）、リモートへ影響する戻し方、overridesがあるときにumapがdirtyになるか。

## 関連
- [McpWriteVerification](McpWriteVerification.md)、[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)、[CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)、[StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)
