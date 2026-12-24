# エラーログの見る場所と文から引く一覧

> 要約: エラーが出たけれど、どこを見ればいいのか分からない、ログの英語の意味が分からない、というときに、見る場所と、ログの文（`ErrRuntime_…`、`Accessed None`、`Disallowed reference`など）から原因と直し方を探せる一覧です。
> 対象: UEFN v44.10（行に版を書いたものは、その版での動き。ほかはv43.00〜v44.10）

## この一覧の使い方

ログの文を、そのままページ内で検索してください。クラス名やパスは毎回変わるので、`is not registered`や`Disallowed reference`のような、変わらない一部分で探すと見つかりやすいです。

エラーがたくさん並んでいるときは、いちばん上から直しましょう。後ろのエラーは、最初の1件につられて出ていることがあります。ログの文が無く、動きだけがおかしい場合は、[RuntimeSymptoms](../01_VerseLanguage/RuntimeSymptoms.md)で症状から探してください。

## どのエラーをどこで見るか

エラーが一覧で並ぶのは、エディタの**Message Log**と、Creator Portalの**Verse Errors**です。残りは**Output Log**か、同じ内容が残るログファイルを検索します。

| 出る場面 | 見る場所 | 引くページ |
|---|---|---|
| Verseのビルド | Message Log（`Window > Message Log`）か、`Verse > Verse Build Message Log` | [CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md) |
| セッション開始・Push Changes | Message Logの「UEFN Validation」。クックの失敗は、Output Logかログファイルを`cook_failure`で検索 | [開始と反映](#セッション開始と反映)、[SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md) |
| 遊んでいる最中（UEFNのセッション） | エディタに出るダイアログ、Output Log（`Window > Output Log`）、ゲーム内のLogタブ。Output Logの`Verse Runtime Errors`も見ます | [実行時エラー](#遊んでいる最中の実行時エラー) |
| 遊んでいる最中（公開版・非公開版・プレイテスト） | Creator Portalでプロジェクトを選び、`Technical`の**Verse Errors**タブ。手元のエディタのログには出ません | [実行時エラー](#遊んでいる最中の実行時エラー) |
| 保存・チェックイン | Output Logの`LogValkyrieValidation: Error`と`SourceControl: Error`、チェックイン画面の赤い帯 | [保存とチェックイン](#保存とチェックイン)、[CheckinBlockersAndValidation](CheckinBlockersAndValidation.md) |
| 公開 | アップロード前の検証はMessage Log。リリースの検証はCreator Portalの`Publishing > Private Versions` | [PublishDiscoverAndPayouts](../04_Gameplay_Platform/PublishDiscoverAndPayouts.md) |
| MCP・Python | ツールの戻り値（`isError`と`returnValue`）。Pythonの`print`はOutput Logの`LogPython` | [MCPとPython](#mcpとpython)、[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |

Creator PortalのVerse Errorsには、エラーの番号・説明・起きた回数・最初と最後の時刻が並びます。Live、Playtest、Private Codeで絞ることもできます。公開した島で「急に動かなくなった」と言われたときは、まずここを見てみましょう。

### ログファイルの場所

エディタのログは、次のファイルに残ります。エディタを再起動すると名前の末尾に`_2`などが付くことがあるので、更新時刻がいちばん新しいものを開いてください。

```
%LOCALAPPDATA%\UnrealEditorFortnite\Saved\Logs\UnrealEditorFortnite.log
```

自分の島に関わるエラーの行だけを一覧にしたいときは、PowerShellで次のように絞ります。

```powershell
Get-ChildItem "$env:LOCALAPPDATA\UnrealEditorFortnite\Saved\Logs\UnrealEditorFortnite*.log" |
    Sort-Object LastWriteTime | Select-Object -Last 1 |
    Select-String -Pattern 'UEFNValidation: Error|LogValkyrieValidation: Error|SourceControl: Error|VerseBuild: Error|ErrRuntime_' | Select-Object -First 50 -ExpandProperty Line
```

いちばん新しいログから、検証・リビジョン管理・ビルド・実行時のエラーを、古い順に50件まで出します。`Error`だけで検索すると、`LogHotfixManager`のような、自分の島と関係のない行もたくさん混ざります。

## ログの文から引く一覧

ビルドで番号（3506、3512など）が出たものは、ここには並べていません。[CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)で番号から探してください。日本語の文は、日本語表示のエディタで出るものです。

### 遊んでいる最中の実行時エラー

実行時エラーは、`if`の失敗とは別のものです。`else`には進まず、そこで処理が止まります。止まる範囲は場合によって違うので、[ConcurrencyRules](../01_VerseLanguage/ConcurrencyRules.md)の10を見てください。

v44.10のセッションでは、エディタのログに次の形で出ます。`Callstack follows:`（長いときは`Truncated callstack follows:`）の下に、止まった関数とファイル、行番号が並ぶので、まずそこを開いてみましょう。

```
LogVerseFramework: Error: VerseRuntime: ErrorRequested: A runtime error was explicitly raised from user code. (User Message: 'spawn point is missing')

Callstack follows:
	[native] (/Verse.org/Verse:)Err(:[]char)
	MyFolder/my_device.verse StartRound:42
```

| ログに出る文 | 意味 | 原因と直し方 | 詳細 |
|---|---|---|---|
| `An unrecoverable Verse runtime error occurred!` | 回復できない実行時エラーで、Verseが止まった（ダイアログの題名） | 本文かログにある`ErrRuntime_…`や`ErrorRequested`の文を、下の行で探します。ダイアログを閉じるまで、MCPも応答しません | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `ErrorRequested: A runtime error was explicitly raised from user code.` | コードの中で`Err()`を呼んだ（v44.10） | `Err("spawn point is missing")`のように書いた行に来ると出ます。渡した文は`(User Message: '…')`に入ります。前提が崩れた理由を直すか、`Err()`をやめて失敗や戻り値で返します | [OutcomeTypes](../01_VerseLanguage/OutcomeTypes.md)の5 |
| `ErrRuntime_Internal: An internal runtime error occurred.` | 内部の実行時エラー。これだけでは原因が決まらない | 続く括弧の中の文（`Attempted to instantiate a null class.`など）を、下の行で探します | — |
| `ErrRuntime_ComputationLimitExceeded` | 1つのtickで、Verseの処理が長すぎた | 大きな処理の途中に`Sleep(0.0)`を入れて、フレームに分けます。1件ずつ配列へ足す形も見直します | [VersePerformancePatterns](../01_VerseLanguage/VersePerformancePatterns.md)の4 |
| `ErrRuntime_IntegerBoundsExceeded` | intの範囲を超えた | 大きすぎるfloatを`Floor[]`などでintにしています。変換の前に範囲を確かめます | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `Value exceeds the range of a 64 bit integer.` | 64ビットを超えたintを、使おうとした | 文字列化や`Mod`、`Quotient`、`Clamp`に渡す前に、範囲に収まるかを確かめます | [verse-language/int](../../verse-language/int.md) |
| `ErrRuntime_Internal … Structured data request failed - Disallowed type` | 会話のAIへ渡した応答の型が使えない（v43.12） | `ai_session.Prompt`と`RegisterAction`の型から、`string`や普通のclassを外します。文字は`message`にします | [ConversationsAndPersonaNpc](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md) |
| `Attempted to instantiate a null class` | 空の型から、物を作ろうとした | `castable_concrete_subtype`などの欄が指すクラスを消していて、参照が空です。値を入れ直すか、部品を外します | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1.1 |
| `Attempt to read a NULL value` | 値の入っていない欄を読んだ | ゲームが動いている間に、必須の欄を持つcomponentをエディタで足しています。足す前にゲームを止めます | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1.1 |
| `Accessed None trying to read Class` | 作り直されて捨てられたクラスを、古いアイテムが読んだ | Push Changesの前に配ったアイテムが、持ち物に残っています。`OnEndSimulation`で、自分の配ったアイテムを外します | [CustomItemRetentionAndDrop](../04_Gameplay_Platform/CustomItemRetentionAndDrop.md)の1 |
| `not valid (pending kill)` | 消えたcomponentやentityに触った | `OnBeginSimulation`から`spawn`したループが、終了後も動いています。ループは`OnSimulate`で回します | [InitializationAndSelfHealing](../02_SceneGraphDesign/InitializationAndSelfHealing.md)の4 |
| `LogEntity: Error` | componentを、作ったときと別のentityに付け替えた（v44.00） | 動作は止まりませんが、将来は禁止されると告知されています。付け先ごとに新しく作ります | [OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| `(Rolling Back)` | その`Print`を含む処理が、ロールバックされた | エラーではありません。値が変わらないときは、`if`の条件や`not`の中で書き換えていないかを見ます。`Err()`で止まる直前の`Print`にも付きます（v44.10） | [FailableRollback](../01_VerseLanguage/FailableRollback.md) |

退出したプレイヤーをキーにセーブを読み書きした場合も、実行時エラーになります。先に`Player.IsActive[]`を確かめてください（[SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)の1）。

### セッション開始と反映

ビルドが通っても、検証かクックで止まることがあります。まずどちらで止まったかを見分けましょう。クックまで成功すると、`Successfully activated content on all platforms`が出ます。

| ログに出る文 | 意味 | 原因と直し方 | 詳細 |
|---|---|---|---|
| `FlowStep_RunLocalValidation(): … 検証に失敗しました` | アップロード前の検証に落ちた | 原因は別の行にあります。`UEFNValidation: Error`で検索すると、どのアセットのどの項目かが分かります | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| `ValkyrieValidator_Properties` | UEFNで変えられない項目を、変えている | その項目をデフォルト値に戻します。Content Browserの`Asset Actions > Fix Validation Issues`でも直せます | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| `AssetCheck: Error: 未初期化のプロパティ:「…」` | 必須の`@editable`に、値が入っていない | 同じ行に、欄の名前とcomponent名が出ます。0でよいときも、別の値を入れてから0に戻します | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1.1 |
| `Disallowed reference`（`AssetValidator_AssetReferenceRestrictions`、`FortValidator_FortExposedAssets`） | 使えないアセットやクラスを参照している | 参照を外します。使っていないテスト用レベルや、消したデバイスへの参照も対象です | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| `cook_failure`、`Failed import for entity` | 消したentityを、ほかのパッケージが参照している | 参照を外して保存し直します | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| `Script error 3506: Unknown member '…' in '…'` | エディタのビルドは通るのに、サーバー側のビルドでWBPのフィールドが見つからない | WBPを保存し直して、`.uasset`にフィールド名が入ったかを確かめます | [UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)の10 |
| `invalid class export ... BlueprintGeneratedClass` | `EP_*`のprefabを、汎用のツールで複製・移動した | 複製をやめて、Widget BPから生成される`*_entity`クラスを使います | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| `CollectionParameter has invalid parameter None` | マテリアルのCollectionParameterが、空の項目を指している | セッション開始時の検証で落ちます。該当のマテリアルのCollectionParameterを確かめます | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の5 |
| `Failed to stage path …, path is a nested repository`、「一部のアセットはアップロードする前にリビジョンコントロールに保存する必要があります」 | `Saved`の中のフォルダを、リビジョン管理に入れようとした | `.loreignore`に`Saved`の除外がありません。`.urcignore`の中身を写します | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1.2 |
| `Module version has too many staged files after validation. Count: …, Maximum: 1024.` | ファイルの数が、上限の1024を超えた（v44.10） | 関連する小さい`.verse`を1つのファイルにまとめて、数を減らします | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1.3 |
| `All assets must be saved before upload.` | 保存できない物があり、アップロードを始められない | Verseのエラーを直してビルドし、保存できる状態に戻します | [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) |
| `Refresh command is not currently available` | Verseだけの反映が使えない | アセット込みのPush Changesに切り替えます。気付かないと、古いコードのまま試すことになります | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `Timed out attempting to stop game before pushing!` | 試合の進行中で、反映の前にゲームを止められなかった | ゲームは古いコードのまま再開しています。セッションを終了して、始め直します | [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)の3 |
| `Failed: canceled by user` | 反映が、エディタ側で取り消された | 新しい変更は送られていません。前の反映が終わってから、もう一度反映します | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.` | Push Changesで、Verseのクラスが作り直された | 自作アイテムのクラスなら、古いアイテムが持ち物に残って増えます。`umg_widget`のものは下の「直さなくてよいログ」を見てください | [CustomItemRetentionAndDrop](../04_Gameplay_Platform/CustomItemRetentionAndDrop.md)の1 |

### 保存とチェックイン

ビルドが通らない間は、保存しないのがいちばん大事です。保存すると、置いたVerse componentが外れることがあります。

| ログや画面に出る文 | 意味 | 原因と直し方 | 詳細 |
|---|---|---|---|
| `LogValkyrieValidation: Error` | 保存時の検証に落ちた | 続きの文（`Disallowed reference`など）を、上の「セッション開始と反映」の表で探します | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |
| 「実験的機能です。削除してから公開してください」 | 公開できない実験的機能を使っている | カメラなら、カメラデバイスに置き換えます | [CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md) |
| `Autosave disabled due to Verse build errors` | Verseのエラーで、自動保存が止まっている | エラーを直してビルドします | [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) |
| `Failed to load the Verse class for this device` | デバイスのVerseクラスが見つからない | コードを戻してビルドします。わざと改名した場合は、`Tools > Data Recovery`でReplaceします | [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md) |
| `Rollback failed. Continuing to work in editor may result in data loss.` | ビルド後のロールバックに失敗した | もう一度ビルドするとクラッシュします。ビルドを重ねずに、UEFNを再起動します | [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)の2 |
| `Rollback unavailable. Continuing to work in editor may result in data loss.` | ビルドに失敗して、ロールバックも使えない | 先にビルドのエラーを直します。新しくクローンした直後なら、古いコードを取ってきていないかも確かめます | [RevisionControlLoreNotes](RevisionControlLoreNotes.md)の9 |
| `Illegal reference to private object: 'Devices_creative_prop_asset …'` | `creative_prop_asset`の欄を持つPrefabを、レベルに置いている | レベルには置かず、実行時にVerseから生成します | [CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)の2 |
| 「チェックアウトできません」 | 他の人がロックしているか、まだ登録されていない新しいファイル | ロック中なら、保存を止めて相手に知らせます。新しいファイルなら、保存した後に「追加」します | [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md) |
| 「他のユーザーによるチェックアウトをクリアする必要があります」 | 他の人のチェックアウトが残っていて、チェックインできない | 検証エラーを減らしても消えません。誰のロックかを確かめます | [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)の1 |
| `AssetCheck: Error: ワールドが空間にロードされたアクタ … を参照します。(WorldPartitionChangelistValidator)` | チェックイン時の検証で、データレイヤーや空間ロードの食い違いが見つかった | Verseから参照する物は、`Is Spatially Loaded`をオフにします。自分の変更と無関係な指摘も出ます | [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)の2 |
| `Failed to sync file` | UEFNを開いたまま、`lore`でファイルを同期した | UEFNを保存せずに閉じてから、やり直します | [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)の2 |

### MCPとPython

ここの文は、ログよりもツールの戻り値に出ることが多いです。AIに作業を頼んでいるときは、戻り値の文をそのまま見せてもらうと早く探せます。

| 出る文 | 意味 | 原因と直し方 | 詳細 |
|---|---|---|---|
| `Request timed out` | 応答の時間内に終わらなかった。失敗とは限らない | `StartSession`や`PushChanges`は、裏で続いています。同じ操作を重ねずに、`GetSessionStatus`で状態を見ます | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `Server unavailable` | MCPが応答していない | エディタにダイアログが出ていないかを見て、人が閉じます。シェーダーのコンパイル中なら、終わるまで待ちます | [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)の8 |
| `the Unreal Editor is running a slow task` | エディタが、自動保存などの重い処理をしている（v44.10） | 少し待って、呼び直します | [ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md)の9 |
| `Tool '…' not found` | ツールの名前の渡し方が違う | `toolset_name`に完全な名前を、`tool_name`に短い名前だけを入れます | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `No connected session to push to` | セッションが切れている | `StartSession`からやり直します | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `not in a startable state` | 接続前か、もうゲームが始まっている | `GetGameState`を見ます。`Running`なら、`StartGame`は要りません | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `No client log was found` | クライアントのログが無い | Verseの`Print`は、`GetVerseOutput`かエディタのログの`LogVerse`で読みます | [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) |
| `No game viewport world is running.` | どのクライアントかを渡していない | `ListClients`で取ったidを、`client_id`に渡します | [McpCapabilityMatrix](McpCapabilityMatrix.md) |
| `Could not attach component` | 同じ基底から派生したcomponentが、もう付いている | 子entityに分けて付けます | [OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| `is not valid BaseComponent` | 渡した参照が、componentを指していない | 改名した後なら、参照を取り直します。入れ子の中身は、Entity用のツールでは読めません | [McpEditableTypeMatrix](McpEditableTypeMatrix.md) |
| `not an allowed value` | デバイスの設定が、その値を受け付けない | シーケンスなどのアセットの欄は、`ObjectToolset.SetProperties`で書きます | [ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md) |
| `Asset does not exist`（保存のとき） | entityや、新しい外部アクタを保存しようとした | entityは`execute_python`で保存します。新しい外部アクタは、エディタで保存します | [McpWriteVerification](McpWriteVerification.md)の4 |
| `paths do not cross object references` | 参照の先の項目を、1回で読もうとした | 先に参照を読み、返ってきたオブジェクトを指定して読み直します | [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)の2 |
| `Rejected: … 'time.sleep(...)' blocks …` | エディタを止める待ち方が、実行前に断られた | `await asyncio.sleep(...)`に替えます | [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md) |
| `imports must be at the top level of the script` | 関数や`try:`の中に`import`がある | `import`を、スクリプトの最上位に移します | [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md) |
| `LogGatherTextFromVerseCommandlet: Failed to build Verse scripts` | 翻訳の書き出しが、Verseのビルドで止まった | 先にビルドを通します | [UITextLocalization](../03_UI_Presentation/UITextLocalization.md) |

### 直さなくてよいログ

次のログは、出ていても作業を止める必要はありません。ただし、似た文で直すべきものもあるので、右の列で見分けてください。

| ログに出る文 | 放っておける理由 | 見分け方 | 詳細 |
|---|---|---|---|
| `ClassSuper path '/verse.org/SceneGraph/UI/umg_widget' that is not registered. Nulling out.` | 正常なときも毎回出る（v43.00） | 自作アイテムなど、自分のクラスの名前なら直す対象です | [UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)の8 |
| `MapCheck: Error: ワールドが空間にロードされたアクタを参照します`、LOD不足の警告 | `Error`と出るが、公開は止まらない | チェックイン時の検証に出たものは、チェックインが止まります | [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)の1 |

## やってしまいがちなこと

ログの最後の1行だけを見て直すのは避けましょう。「検証に失敗しました」や`cook_failure`は結果を伝えているだけで、原因はその手前の行にあります。

公開版の不具合を、手元のOutput Logで探し続けるのも遠回りです。手元に出るのはUEFNのセッションの分だけなので、Creator PortalのVerse Errorsを見てください。

出典: https://dev.epicgames.com/documentation/en-us/fortnite/debugging-and-troubleshooting-in-verse / https://dev.epicgames.com/documentation/fortnite/technical-performance-in-fortnite / https://dev.epicgames.com/documentation/fortnite/user-interface-reference-for-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/34-30-fortnite-ecosystem-updates-and-release-notes

## 関連
- [CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)
- [RuntimeSymptoms](../01_VerseLanguage/RuntimeSymptoms.md)
- [SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)
- [PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)
- [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
