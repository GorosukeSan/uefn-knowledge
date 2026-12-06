# Verse ビルド・保存・同期の安全手順

> 要約: `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`（v44.00）の結果の読み方、ビルドが通らない状態で保存すると entity の Verse component が消える事故、Rollback failed 後のクラッシュ、並行作業のコンフリクトでの消失を防ぐ手順。AI が Verse を変更してビルド・保存するときに使う。component の消失・成功の段階・並行作業の対処はこのページが正本。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（0 は v44.00 の MCP 実行で確認。1・2・4・6〜8 の事故は v43.00〜v43.10 の実機での観察。節ごとに印を付ける）

## 問題 / 背景
- Verse クラスが読めない状態（ビルド失敗中、同期直後で再ビルド前、競合解決でビルド不能）でレベルや entity パッケージを保存すると、entity から Verse component がすべて外れた版が保存される（パッケージが大きく縮む）。
- 他人がロック中のパッケージを含む状態で BuildAll すると、クラス再生成で component が外れた版が保存された事例もある。
- BuildAll の後にログへ `Rollback failed. Continuing to work in editor may result in data loss.` が出た状態で再度 BuildAll すると UEFN がクラッシュする（CDO did not load / ClassDefaultObject != nullptr）。
- BuildAll がタイムアウトしてそのまま UEFN が落ちたこともある。
- 「BuildAll 0 件」はゲーム内で正しく動く証明ではない。

## 解決策

### 0. BuildAll と診断の読み方（v44.00）
- ビルドは `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`（片側だけ確認（v44.00 MCP））。戻り値は診断の配列で、各項目は `severity`（Error / Warning / Information / Hint）・`code`（3588 などの番号。無ければ 0）・`message`・`filePath`（Verse の仮想パス）・`span`（開始・終了の行と文字）。**Error の項目が無ければ成功**。
- 直前のビルドの診断は、誰が始めたビルドでも `GetLastBuildDiagnostics` で読める（最初のビルドの前は空）。人がエディタでビルドした後の確認に使う。
- 説明文: ビルドは次のティックで始まり、ダイアログを待たない。Python から呼ぶときは結果を `await` する（ビジーウェイトするとビルドが走るティックを止める）。
- 同じツールセットにファイル操作がある（ReadFile / WriteFile / Replace / Delete / Move / Copy / ListFiles / FileTree / SearchFiles / CreateDirectory / GetProjectInfo / GetWorkspaceFolders）。パスは Verse の仮想パス（`/<project>/Sub/Foo.verse`、ルートは `""`）。依存パッケージは `GetWorkspaceFolders` の場所に読み取り専用で載る。
- `Delete` は .verse ファイル、または「.verse だけを含むフォルダ」を消せる（片側だけ確認（v44.00 MCP）。検証用に写したフォルダをビルドの後で消し、次のビルドが誤り 0 件に戻った）。エディタを開いたまま試しのフォルダを片付けるときは、ディスクから消さずにこれを使う（8）。v43.x では `VerseToolset.VerseToolset.BuildAll` で、`Delete` は `bRecursive` が必須、.verse 以外があるフォルダは拒否した。

### 1. ビルドが通らない状態では絶対に保存しない
- 同期（Lore の取得・競合解決）の後は、まず Verse をビルドし、成功してから保存する。
- 保存後、entity パッケージの `.uasset` に component 名の文字列が残っているか（grep）、サイズが急に縮んでいないかを確認する。
- 復旧: UEFN を閉じ、Autosaves の版をコピーで戻し、それ以降の設定を MCP で入れ直す（[AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md) の JSON ダンプが役立つ）。
- v43.00 では、プロジェクトを開いた直後のビルドが失敗すると、その Verse クラスを使う entity は仮の型（プレースホルダー）で読み込まれる。このとき位置・回転・スケールがまとめてずれて見える。**この状態で保存しない。** 保存せずに開き直してビルドが通ると、元の transform に戻った（片側だけ確認（v43.00 実機））。
- v43.00 の「データ復元」（Tools > Data Recovery）で、プレースホルダーの状態では保存が止まるようになった、とリリースノートにある。しかし v43.10 の実機では、ビルドエラー中の**自動保存**で、Verse の component が外れた状態のレベルが保存された（6）。保存が止まる前提にしない（片側だけ確認（v43.10 実機））。

### 2. Rollback failed が出たら再ビルドしない
- ログに `Rollback failed` が出たら、続けて BuildAll せずユーザーに UEFN の再起動を依頼する。再起動後は自動コンパイルで通る。

### 3. 成功の段階を書き分ける
| 段階 | 意味 |
|---|---|
| BuildAll エラー 0 | コンパイルが通った。既存の警告が残っていれば「診断が空配列」は未達と書く |
| 診断が空配列 | 警告もなし |
| レベルに配置済み | entity / component / 参照が置かれ、保存された |
| 実機で確認 | セッションで動作を見た |
| 人がレビュー | 人が内容を確認した |
- 新規 .verse ファイルがビルド対象に入っているかは、わざとエラーを入れたビルドで確かめる。
- アセットを新規作成・変更したときは Verse のみの反映（`bVerseOnly`）では足りない。ログに `Validating asset` / `Cooking` が出るアセット込みの Push Changes が必要。
- v43.00 の MCP では、セッション中の `SessionToolset.PushChanges(bVerseOnly=true)` が「Refresh command is not currently available」で使えなかった。`bVerseOnly=false` は使え、ゲームが自動で再開した（片側だけ確認（v43.00 実機）→ [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)）。
- ただし試合の進行中に `PushChanges(bVerseOnly=false)` を呼ぶと「Timed out attempting to stop game before pushing!」で失敗し、ラウンドが**古いコードのまま**再開してからセッションが切れたことがある（片側だけ確認（v43.00 実機））。このときの実行結果は新しいコードのものではない。「Push した = 新しいコードで動いた」とせず、出力に新しいコードだけが出す行（版の印など）があるか確かめる。立て直しは `StopSession` → `StartSession`。

### 4. 並行作業のコンフリクト
- 同じパッケージを別作業と並行して変えると、同期の競合解決でサーバー版が採用され、こちらの追加 entity/component が消える。
- 発端は「チェックアウト失敗（ログ『チェックアウトできません』）のままローカル保存」。チェックアウト失敗を見たら保存を止めて人に知らせる。
- 子 entity を足すと親 entity のパッケージを書き換える。親を他人がロック中なら子を置けない → レベル直下に仮置きして記録する。
- 消えたら最新版へ同じ変更を付け直し、両方が入った版をすぐチェックインする。

### 5. UEFN の外の型チェッカーの合格は一次チェック。最終判定は UEFN の BuildAll（v43.10 と v44.00 で確認）
- UEFN の外で動く Verse 型チェッカーは速いが、次のものは UEFN の BuildAll でだけエラーになった（ビルドで確認（v43.10））:
  - 「関数を引数で受けて `Subscribe` に渡す」共通ヘルパー → UEFN で 3502。購読は呼び出し側に直接書く。
  - `description_component` の派生での message の既定値上書き、新しく足したフィールド名の衝突（[01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md) の 7）。
- **v44.00 の 2 つの衝突は、ダイジェストを読むだけの型チェッカーでは検出できない**（ビルドで確認（v44.00）。UEFN の BuildAll ではエラー）:
  - 自分の `UI` モジュール（フォルダ）を参照するファイルで `using { /Verse.org/SceneGraph }` もしていると 3588（`/Verse.org/SceneGraph` の空の `UI` モジュールとの曖昧さ。空なのでダイジェストに載らない）。
  - `/UnrealEngine.com/Temporary/UI` と `/UnrealEngine.com/Temporary/SpatialMath` を同じファイルで using して vector2 の関数・演算子を使うと 3518。
  - 直し方は [01_VerseLanguage](../01_VerseLanguage/) 側のページ。新しい版に上げたら、外部チェッカーの合格に関係なく UEFN で BuildAll を流す。
- **プロジェクトのパスに日本語などの非 ASCII 文字があると、ある外部チェッカーが .verse を 1 つも読まずに「OK」を返した**。その間の合格は無意味になる。ASCII だけのパスへ写してから検査し、結果は「読んだファイル数」も合わせて見る。
- そのあいだに UEFN のビルドで初めて出たエラー（`<suspends>` の関数を `if (...)` の条件や `option{...}` の中で呼ぶ（3512）、`using` の不足、中身が空になった関数、消した定数を同期で入った他の人のファイルが使っている）は、チェッカーが何も読んでいなかったせいで、チェッカーの限界とは言えない。シンボルを消すときは全文 grep も併用する。

```verse
# NG: suspends の関数（AwaitConfirm は <suspends>）を if の条件で呼んでいる
if (Confirmed := AwaitConfirm(Agent)):
    Proceed(Agent)
```

直した例: 条件の外で呼び、結果だけを判定する（型チェック済み・v44.00）。`creative_device` の派生クラスの中に置き、`OnBegin` が各プレイヤーについて `HandleAgent` を呼ぶ。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

confirm_example_device := class(creative_device):

    AwaitConfirm(Agent:agent)<suspends>:logic =
        Sleep(1.0)
        true

    Proceed(Agent:agent):void =
        Print("Proceed")

    HandleAgent(Agent:agent)<suspends>:void =
        Confirmed := AwaitConfirm(Agent)
        if (Confirmed?):
            Proceed(Agent)

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            HandleAgent(Player)
```

### 6. ビルドが壊れている間の自動保存で、置いた Verse component が外れる（片側だけ確認（v43.10 実機））
- Verse のビルドエラー中（クラスが存在しない状態）に UEFN の自動保存が走ると、そのクラスの component が entity から外れた状態でレベルのファイルが保存された。
- ビルドを壊していた時間帯の後は、置いた component が残っているかを MCP で確かめ、外れていれば付け直す。同じ時刻に保存された他のレベルファイルも疑う。
- 大量の並列編集の途中で、エディタ側の Verse ビルドが走る（人の操作や自動）とクラスが一時的に消える。編集が終わるまで手動ビルドを控えてもらい、終わってから BuildAll と配置のクラスの確認をする。

### 7. 「データリカバリ」画面ではゴミ箱を押さない（片側だけ確認（v43.10 実機））
- 編集中にビルドが走ってクラスが一時的に消えると、「クラスが見つからない」component の一覧（参照の数つき）がデータリカバリ画面に出る。ゴミ箱は「参照を消す」操作で、置いた component が消える。押さない。
- 直後の BuildAll が通ればクラスは戻る。配置のクラスと未保存の変更が無いことを MCP で確かめる。復元（↺）は無害だが要らない。

### 8. エディタを開いたまま Verse のフォルダを消して戻さない（片側だけ確認（v43.10 実機））
- フォルダを消すなら、エディタの `VerseSourceEditorSubsystem.Delete`（.verse だけのフォルダ）を使う（0）。
- 編集をやり直すために Verse のフォルダごと消して写しから戻したら、エディタが一部のモジュールを見失い、BuildAll が失敗した。ファイルを 1 つずつ作り直して復旧した（置いた component の数も確認）。
- 戻すときはフォルダごと消さず、ファイル単位で上書きする。写し（スナップショット）は差分の確認用に取っておく。

## アンチパターン
- 同期直後、ビルド前にレベルを保存する。
- 開いた直後のビルド失敗で entity がずれて見えるときに、位置を直して保存する（プレースホルダーの状態を保存してしまう）。
- BuildAll が失敗したまま MCP でレベル変更を続けて保存する。
- `Rollback failed` を無視して BuildAll を繰り返す。
- 「ビルドが通った」を「動いた」と報告する。
- PushChanges が失敗・タイムアウトした直後の実行結果を、新しいコードの結果として扱う。
- 外部型チェッカーの 0 件だけで「ビルドが通った」と報告する（UEFN の BuildAll まで流す）。
- データリカバリ画面のゴミ箱を押す。
- エディタを開いたまま Verse のフォルダを rm -rf して写しから戻す。

## 関連
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)、[RevisionControlLoreNotes](RevisionControlLoreNotes.md)、[StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)、[AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)
- [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)、[04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)（要点と参照のみ）
