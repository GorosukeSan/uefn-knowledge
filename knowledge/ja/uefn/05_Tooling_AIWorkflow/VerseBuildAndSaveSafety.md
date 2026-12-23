# Verse ビルド・保存・同期の安全手順

> 要約: ビルドが通らないまま保存したら、置いたはずのVerse componentが消えていた。そういう事故を防ぐための、ビルド・保存・同期の手順です。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（0 は v44.00 の MCP 実行で確認。1・2・4・6〜8 の事故は v43.00〜v43.10 の実機での観察。節ごとの内訳は「確認したこと」。データ復元の節は公式ドキュメントだけ）

## はじめに
AIがVerseを変更して、ビルドと保存まで行うときに読んでほしいページです。componentの消失、成功の段階の書き分け、並行作業の対処については、このページを正本にしています。

Verseクラスが読めない状態でレベルやentityパッケージを保存すると、entityからVerse componentがすべて外れた版が保存されます。ビルド失敗中や、同期直後で再ビルドする前、競合解決でビルドできないときが当てはまります。この場合、パッケージは大きく縮みます。

他の人がロック中のパッケージを含んだままBuildAllして、クラスの再生成でcomponentが外れた版が保存された事例もあります。

BuildAllの後、ログに`Rollback failed. Continuing to work in editor may result in data loss.`が出ている状態でもう一度BuildAllすると、UEFNがクラッシュします（CDO did not load / ClassDefaultObject != nullptr）。BuildAllがタイムアウトして、そのままUEFNが落ちたこともあります。

それと、BuildAllが0件でも、ゲーム内で正しく動く証明にはなりません。

## ビルドと保存の手順

### 0. BuildAllと診断の読み方（v44.00）
ビルドは`SolarisEditor.VerseSourceEditorSubsystem.BuildAll`です。戻り値は診断の配列で、Errorの項目が無ければ成功です。各項目には次の情報が入っています。

| 項目 | 中身 |
|---|---|
| `severity` | Error / Warning / Information / Hint |
| `code` | 3588などの番号（無ければ0） |
| `message` | メッセージ |
| `filePath` | Verseの仮想パス |
| `span` | 開始と終了の行と文字 |

直前のビルドの診断は、誰が始めたビルドでも`GetLastBuildDiagnostics`で読めます（最初のビルドの前は空です）。人がエディタでビルドした後の確認に使えます。

ビルドは次のティックで始まり、ダイアログを待たない、と説明文にあります。Pythonから呼ぶ場合は、結果を`await`してください。ビジーウェイトすると、ビルドが走るティックを止めてしまいます。

同じツールセットにはファイル操作もあって、ReadFile / WriteFile / Replace / Delete / Move / Copy / ListFiles / FileTree / SearchFiles / CreateDirectory / GetProjectInfo / GetWorkspaceFoldersが使えます。パスはVerseの仮想パスです（`/<project>/Sub/Foo.verse`、ルートは`""`）。依存パッケージは、`GetWorkspaceFolders`の場所に読み取り専用で載ります。

`Delete`で消せるのは、.verseファイルか、.verseだけを含むフォルダです。検証用に写したフォルダをビルドの後で消すと、次のビルドは誤り0件に戻りました。エディタを開いたまま試しのフォルダを片付けるときは、ディスクから消さずにこちらを使ってください（8を参照）。

v43.xでは`VerseToolset.VerseToolset.BuildAll`でした。`Delete`は`bRecursive`が必須で、.verse以外があるフォルダは拒否されました。

### 1. ビルドが通らない状態では絶対に保存しない
Loreの取得や競合解決で同期した後は、まずVerseをビルドして、成功してから保存します。保存したら、entityパッケージの`.uasset`にcomponent名の文字列が残っているかをgrepして、サイズが急に縮んでいないかも見ておきましょう。

もし外れた版を保存してしまった場合は、UEFNを閉じてAutosavesの版をコピーで戻します。それ以降の設定はMCPで入れ直します。[AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)のJSONダンプがあると役立ちます。

プロジェクトを開いた直後のビルドが失敗すると、そのVerseクラスを使うentityは仮の型（プレースホルダー）で読み込まれます。このとき、位置・回転・スケールがまとめてずれて見えます。**この状態で保存しないでください。** 保存せずに開き直してビルドが通ると、元のtransformに戻りました。

v43.00の「データ復元」（Tools > Data Recovery）で、プレースホルダーの状態では保存が止まるようになった、とリリースノートにはあります。ところがv43.10の実機では、ビルドエラー中の自動保存で、Verseのcomponentが外れた状態のレベルが保存されました（6を参照）。保存が止まることを前提にしないでください。

### 2. Rollback failedが出たら再ビルドしない
ログに`Rollback failed`が出たら、続けてBuildAllせずに、ユーザーにUEFNの再起動をお願いします。再起動後は自動コンパイルで通ります。

### 3. 成功の段階を書き分ける
「成功しました」とまとめずに、どこまで確かめたかを分けて書きます。

| 段階 | 意味 |
|---|---|
| BuildAllエラー0 | コンパイルが通った状態です。既存の警告が残っていれば「診断が空配列」は未達と書きます |
| 診断が空配列 | 警告もありません |
| レベルに配置済み | entity / component / 参照が置かれ、保存された状態です |
| 実機で確認 | セッションで動作を見た状態です |
| 人がレビュー | 人が内容を確認した状態です |

新しく作った.verseファイルがビルド対象に入っているかは、わざとエラーを入れたビルドで確かめます。

また、アセットを新規作成・変更したときは、Verseのみの反映（`bVerseOnly`）では足りません。ログに`Validating asset`や`Cooking`が出る、アセット込みのPush Changesが必要です。

v43.00のMCPでは、セッション中の`SessionToolset.PushChanges(bVerseOnly=true)`が「Refresh command is not currently available」で使えませんでした。`bVerseOnly=false`は使えて、ゲームは自動で再開しました（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)）。

ただし、試合の進行中に`PushChanges(bVerseOnly=false)`を呼んで「Timed out attempting to stop game before pushing!」で失敗したことがあります。このときはラウンドが古いコードのまま再開してから、セッションが切れました。その実行結果は、新しいコードのものではありません。

「Pushしたから新しいコードで動いた」とは考えず、新しいコードだけが出す行（版の印など）が出力にあるかを確かめてください。立て直すときは`StopSession` → `StartSession`です。

### 4. 並行作業のコンフリクト
同じパッケージを別の作業と並行して変えると、同期の競合解決でサーバー版が採用されて、こちらで追加したentityやcomponentが消えます。

発端は、チェックアウトに失敗したまま（ログ「チェックアウトできません」）ローカル保存することです。チェックアウト失敗を見たら、保存を止めて人に知らせます。

子entityを足すと、親entityのパッケージが書き換わります。親を他の人がロックしている場合は子を置けないので、レベル直下に仮置きして記録しておきます。

もし消えてしまったら、最新版に同じ変更を付け直して、両方が入った版をすぐチェックインします。

### 5. UEFNの外の型チェッカーの合格は一次チェック。最終判定はUEFNのBuildAll（v43.10とv44.00で確認）
UEFNの外で動くVerse型チェッカーは速くて便利です。ただ、次のものはUEFNのBuildAllでだけエラーになりました。

- 「関数を引数で受けて`Subscribe`に渡す」共通ヘルパーは、UEFNで3502になりました。サブスクライブは呼び出し側に直接書きます。
- `description_component`の派生で、messageの既定値を上書きした場合と、足したフィールド名が既存の名前と衝突した場合にもエラーになりました（[01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md)の7）。

さらに、ダイジェストを読むだけの型チェッカーでは検出できない衝突が2つあります。

- 自分の`UI`モジュール（フォルダ）を参照するファイルで`using { /Verse.org/SceneGraph }`もしていると、3588になります。`/Verse.org/SceneGraph`にある空の`UI`モジュールと曖昧になるためで、空なのでダイジェストには載りません。
- `/UnrealEngine.com/Temporary/UI`と`/UnrealEngine.com/Temporary/SpatialMath`を同じファイルでusingしてvector2の関数や演算子を使うと、3518になります。

直し方は[01_VerseLanguage](../01_VerseLanguage/)側のページにあります。新しい版に上げたときは、外部チェッカーが合格していてもUEFNでBuildAllを流してください。

それと、プロジェクトのパスに日本語などの非ASCII文字があると、ある外部チェッカーは.verseを1つも読まずに「OK」を返しました。これでは合格の意味がありません。ASCIIだけのパスに写してから検査して、読んだファイル数も一緒に見ます。

その間に、UEFNのビルドで初めて出たエラーがありました。`<suspends>`の関数を`if (...)`の条件や`option{...}`の中で呼ぶ（3512）、`using`の不足、中身が空になった関数、消した定数を同期で入った他の人のファイルが使っている、などです。チェッカーが何も読んでいなかったせいなので、チェッカーの限界とは言えません。シンボルを消すときは、全文grepも併用してください。

```verse
# NG: suspends の関数（AwaitConfirm は <suspends>）を if の条件で呼んでいる
if (Confirmed := AwaitConfirm(Agent)):
    Proceed(Agent)
```

AwaitConfirmはsuspendsの関数なので、このようにifの条件で呼ぶとエラーになります。直すには、条件の外で呼んで、結果だけを判定します。
（型チェック済み・v44.00）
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

先にConfirmedへ結果を入れてから、`if`で判定しています。これは`creative_device`の派生クラスに置く形で、`OnBegin`が各プレイヤーについて`HandleAgent`を呼びます。

### 6. ビルドが壊れている間の自動保存で、置いたVerse componentが外れる（片側だけ確認（v43.10実機））
Verseのビルドエラー中でクラスが存在しないときにUEFNの自動保存が走ると、そのクラスのcomponentがentityから外れた状態でレベルのファイルが保存されました。

ビルドを壊していた時間帯の後は、置いたcomponentが残っているかをMCPで確かめて、外れていれば付け直します。同じ時刻に保存された他のレベルファイルも疑ってみてください。

大量の並列編集をしている途中で、人の操作や自動でエディタ側のVerseビルドが走ると、クラスが一時的に消えます。編集が終わるまで手動ビルドは控えてもらい、終わってからBuildAllと配置のクラスの確認をします。

### 7. 「データリカバリ」画面ではゴミ箱を押さない（片側だけ確認（v43.10実機））
編集中にビルドが走ってクラスが一時的に消えると、データリカバリ画面に「クラスが見つからない」componentの一覧が参照の数つきで出ます。

ここでゴミ箱を押すのは「参照を消す」操作なので、置いたcomponentが消えます。押さないでください。

直後のBuildAllが通れば、クラスは戻ります。配置のクラスと、未保存の変更が無いことをMCPで確かめます。復元（↺）は押しても害はありませんが、要りません。

### 8. エディタを開いたままVerseのフォルダを消して戻さない（片側だけ確認（v43.10実機））
編集をやり直そうとして、Verseのフォルダごと消して写しから戻したら、エディタが一部のモジュールを見失ってBuildAllが失敗しました。ファイルを1つずつ作り直して、置いたcomponentの数も確認しながら復旧しています。

戻すときはフォルダごと消さず、ファイル単位で上書きします。写し（スナップショット）は、差分の確認用に取っておくと便利です。もしフォルダを消す必要がある場合は、エディタの`VerseSourceEditorSubsystem.Delete`（.verseだけのフォルダ）を使ってください（0を参照）。

### データ復元（Data Recovery）の仕組み（公式ドキュメント）
Verseのクラスが改名・移動・削除された、またはコンパイルできなくて見つからない場合、UEFNは物体を捨てません。プレースホルダーで残して、保存済みの値を保ってくれます。対象は、デバイスのVerse部分、Scene Graphのentityとcomponent、Verseクラスの`@editable`に入ったオブジェクト、NPCのVerseの振る舞い、アセットが無くなったprefabです。

起きるのは、次のような場面です。

- クラスを改名・削除した後に、レベルやprefabを開いた。
- Verseをビルドしたら、使用中のクラスが消えていた。
- Verseのビルドエラーがあるプロジェクトを開いて、**Skip Rebuild**を選んだ（エラーの無いファイルのクラスを使う物も、全部プレースホルダーになります）。
- 他から使われているprefabを消した。

公式の説明では、プレースホルダーを含むレベルやprefabは保存できず、ファイルは元のデータのままです。Verseにエラーがあるときは自動保存も止まります（「Autosave disabled due to Verse build errors」）。Launch SessionとPush Changesは保存してからアップロードするので、保存できないと「All assets must be saved before upload.」で止まります。

要確認なのが、「自動保存が止まる」という点です。v43.10の実機では、componentが外れたレベルが保存されたので食い違っています（6を参照）。保存が止まる前提にはしないでください。

見分けるには、Outlinerの赤い警告（親entityは灰色で件数）、Detailsの赤いアイコン、デバイスの「Failed to load the Verse class for this device」を見ます。Tools > Data Recoveryを開くと、欠けたクラスごとの一覧が出ます（Navigate / Replace / Delete）。

直し方は次のとおりです。

1. 間違いやコンパイルエラーの場合は、コードを戻してビルド → 保存します。プレースホルダーが元に戻ります。まだ保存できない状態で保存を促されたら、Cancelしてビルドだけ通してください。prefabの削除はLoreなどから戻します。
2. 意図した改名の場合は**Replace**します。候補は、欠けたクラスに一番近い既存の親クラスとその派生です。新旧に共通のプロパティの値だけが残り、ほかは保存時に失われます。
3. 不要なら**Delete**します。デバイスのVerse部分ならデバイスも消えて、その参照はNoneになります。ReplaceとDeleteは同じクラスの全部に効き、保存すると取り消せません。

もしSkip Rebuildしてしまったときは、ReplaceもDeleteもしないでください。エラーを直してビルドすれば、元の物体に戻ります。「Data Loss Warning」が出たら、Fix Errors Firstでビルドエラーのダイアログへ戻ります。

出典: https://dev.epicgames.com/documentation/fortnite/data-recovery-system-in-unreal-editor-for-fortnite

## やりがちな失敗
- 同期した直後、ビルドする前にレベルを保存する。
- 開いた直後のビルド失敗でentityがずれて見えるときに、位置を直して保存する（プレースホルダーの状態を保存してしまいます）。
- BuildAllが失敗したまま、MCPでレベル変更を続けて保存する。
- `Rollback failed`を無視してBuildAllを繰り返す。
- 「ビルドが通った」を「動いた」と報告する。
- PushChangesが失敗・タイムアウトした直後の実行結果を、新しいコードの結果として扱う。
- 外部型チェッカーの0件だけで「ビルドが通った」と報告する（UEFNのBuildAllまで流してください）。
- データリカバリ画面のゴミ箱を押す。
- エディタを開いたままVerseのフォルダをrm -rfして、写しから戻す。

## 確認したこと
- 片側だけ確認（v44.00 MCP）: 0のBuildAllと診断の読み方、`Delete`の動き。
- 片側だけ確認（v43.00実機）: 1の「開いた直後のビルド失敗でずれて見える」こと、3の`PushChanges`の失敗。
- 片側だけ確認（v43.10実機）: 1の自動保存の件と、6・7・8の事故。
- ビルドで確認（v43.10 / v44.00）: 5のUEFNのBuildAllでだけ出たエラー。
- 公式ドキュメントだけ: データ復元の節。このうち「自動保存が止まる」は要確認です。

## 関連
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)、[RevisionControlLoreNotes](RevisionControlLoreNotes.md)、[StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)、[AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)
- [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)、[04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)（要点と参照のみ）
