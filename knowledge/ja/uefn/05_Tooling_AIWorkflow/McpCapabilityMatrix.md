# MCP でできること / できないこと（一覧表）

> 要約: UEFNのMCPで作業を任せる前に、何が自動化できて何が手作業になるのかを知りたいときの早見表です。
> 対象: UEFN v44.10（v44.10 で確かめた行だけ。表の「確度」列を参照） ／ 確かさ: 片側だけ確認（v44.10 / v44.00 の MCP 一覧と実行、v43.x の実測）

## はじめに

MCPのツールは「成功」を返しても、値が入っていなかったり、保存されなかったり、Validationで落ちたりすることがあります。できる・できないを知らずに進めると、作業の途中で人の手作業に戻すことになります。作業計画を立てる前や、`@editable`の型を決める前に、このページを見ておきましょう。

ツールセットの顔ぶれと名前は、UEFNのバージョンで変わります。v43.10 → v44.00では多数のツールが増えて、多数が消えました。大きいのは次の組み替えです。そのため、古いメモのツール名はそのまま使えないことが多いです。

- Verseのソースとビルド → `SolarisEditor.VerseSourceEditorSubsystem`
- デバイス → `CreativeDeviceTools` ＋ `LevelToolset.AddToSceneFromAsset` ＋ `ObjectToolset`
- entity / prefab → `EntityEditor.SceneGraphEditorSubsystem`
- UMG → `UMGEditor.*`
- Sequencer → `LevelSequenceEditor.*` / `SequencerScripting.*`

表の「確度」列が「v43.xの実測」の行は、移動先のツールでも同じ挙動かを確かめてから使ってください。

v44.10の一覧は、109ツールセット / 1676ツールです。v44.00は97 / 1429で、追加288、削除41、引数変更2、説明変更176という差があります。主な追加と移動は、下の「v44.10の追加と移動」にまとめています。

Scene GraphのあるUEFNプロジェクトでは、v44.10からMCP側の指示が、AIエージェントにレガシーのクリエイティブ仕掛けよりScene Graphを優先させる形になっています。デバイスを置かせたいときは、その旨を指示に書いてください。ちなみに、素のUE向けのMCP資料やプラグインの記述は、UEFNに当てはまらないものが多いです。

## 進め方

### 判定の手順

1. 作業前にスキーマを確かめます。v44.00の入口のツールは、`list_toolsets` / `describe_toolsets`（名前の配列と`include_schemas`）/ `describe_tools` / `call_tool`です。`unreal`のAPIやツールの説明は、`PythonScriptingTools.get_symbol` / `search_symbols`でも引けます。ツール名や引数は推測しないでください（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。
2. 下の表で「不可」の操作は、最初からエディタ作業リストに載せます（[AutomationDecisionPolicy](AutomationDecisionPolicy.md)）。
3. 「可」でも、書き込みは必ず読み戻してください（[McpWriteVerification](McpWriteVerification.md)）。

### ツールセットの地図（v44.00）

役割ごとに、どのツールセットを使うかをまとめた表です。かっこ内の数は、ツールの数です。

| 役割 | v44.00のツールセット | v43.xでの名前 |
|---|---|---|
| 入口 | `list_toolsets` / `describe_toolsets` / `describe_tools` / `call_tool` | `list_toolsets` / `describe_toolset`（単数）/ `call_tool` |
| Verseのソースとビルド | `SolarisEditor.VerseSourceEditorSubsystem`（14: BuildAll、GetLastBuildDiagnostics、GetProjectInfo、GetWorkspaceFolders、ReadFile / WriteFile / Replace / Delete / Move / Copy / ListFiles / FileTree / SearchFiles / CreateDirectory） | `VerseToolset.VerseToolset`（GrepはSearchFilesに） |
| デバイスの配置 | `EditorToolset.LevelToolset.AddToSceneFromAsset`（assetPathは`ListDeviceAssets`のAssetPath） | `DeviceToolset.PlaceDevice` |
| デバイスのカタログ・組み込みデバイスのオプション・イベント配線 | `CreativeDeviceTools.CreativeDeviceSubsystem`（8: ListDeviceAssets、ListClassicDeviceOptions、GetClassicDeviceOptionValues、SetClassicDeviceOption、GetBindingOptions、AddEventBinding、RemoveEventBinding、ListEventBindings） | `ValkyrieFortniteToolset.DeviceToolset` |
| Verseデバイスの @editable | `EditorToolset.ObjectToolset.SetProperties` / `GetProperties`（値はJSON文字列。設定は`Script`サブオブジェクトにある） | `DeviceToolset.ListDeviceProperties` / `Get/SetDeviceProperty` |
| entity・prefab | `EntityEditor.SceneGraphEditorSubsystem`（28。ListEntities、DescribeWorld、DescribePrefab、DescribeArchetypeChain / Graph、GetEntityBounds、ReplaceEntityなどが増えた） | `ValkyrieToolset.EntityToolset` / `PrefabToolset` |
| componentの値 | v44.00の一覧に`SetComponentProperty` / `GetComponentProperty` / `ListComponentProperties`はありません。componentを`ObjectToolset`のinstanceに渡す形になります（説明文のみ） | `EntityToolset.Get/SetComponentProperty` |
| アクタのVerseタグ | `VerseTagsEditor.VerseTagsEditorSubsystem`（AddActorTags / RemoveActorTags / GetActorTags / FindActorsWithTags / ListTags） | `ActorToolset.AddComponent` ＋ `ObjectToolset`の手作業 |
| UMG | `UMGEditor.WidgetBlueprintEditorSubsystem`（20。AddWidgetはCreateAndAddWidgetに）/ `UMGEditor.UMGDebuggerSubsystem` | `UMGToolSet.UMGToolSet` / `UMGDebugToolSet` |
| Sequencer | `LevelSequenceEditor.*`（2つ、103）、`SequencerScripting.*`（12、139）、`SequencerScriptingEditor.SequencerToolsFunctionLibrary`、`ControlRigEditor.ControlRigSequencerEditorLibrary`（228） | `animation_toolset.toolsets.*`（7つ） |
| PCG | `PCGEditor.PCGEditorSubsystem`（43）と`PCGToolset.PCGToolset`（32）が並びます | `PCGToolset.PCGToolset` |
| プレイセッション | `ValkyrieFortniteToolset.SessionToolset`（10。ListClientsがここに） | 同じ ＋ `BeaconClientsToolset.ListClients` |
| エディタ内Python | `editor_toolset.toolsets.python_scripting.PythonScriptingTools`（execute_python / read_me / get_symbol / search_symbols） | 同じ（grep_stubsあり）＋ `ProgrammaticToolset.execute_tool_script` |
| プロジェクト | `ValkyrieEditor.ValkyrieProjectManager`（開く・閉じる・作る・再読み込み）、`ValkyrieProject`（参照コンテンツ）、`ValkyrieProjectSize` | — |
| 入力 | `InputToolset.InputToolset`（ApplyInput / IsInputApplied） | — |
| メモリ | `ValkyrieFortniteToolset.MemoryCalculationToolset`（Memory Calculationタブの結果を読む） | — |
| 削除 | `QuestEditorAssistant.QuestEditorToolset`、`BeaconClientsToolset`、`ProgrammaticToolset`、上の旧名すべて | |
| そのほか新規 | `CanvasToolset.*`、`SemanticSearchToolset.SemanticSearchToolset`（アセットの意味検索）、`WidgetFinder.WidgetFinderSubsystem`、`BYOKGenericProvider`、`CrashDiagnosticsToolset`、`Forge.ForgeToolset`、`MeshPartitionEditor`、`DoodleEditor`、`DataflowEditor`、`OptimusScripting`、`RigMapperEditor.*`、`MetaHuman*`、`CaptureManagerToolset.*` | — |

変わらず残ったのは、次のものです。

- `EditorToolset.*`（Actor / Asset / EditorApp / Level / Material / MaterialInstance / Object / StaticMesh / SkeletalMesh / Textureなど）
- `SceneCaptureToolset`（録画のツールが増えました）
- `MVVMToolset`、`VerseFieldsToolset`、`WidgetStaticAnalysisToolset`、`NiagaraToolsets.*`、`MetaSoundToolset`、`FortPlayerToolset`
- `ToolsetRegistry.AgentSkillToolset`、`ValkyrieRevisionControl`、`ValkyriePythonToolset`、`SpatialProfilerToolset`、`InsightsToolset.*`、`PhysicsToolsets`、`geometry_toolset`

説明文の中では`SlateInspectorToolset`が案内されますが、v44.00の一覧にはありません。

### v44.10の追加と移動

ツール一覧の差分です。「呼んで確かめた」と書いたもの以外は、一覧にあることを見ただけです。

追加されたものは次のとおりです。

- `WidgetExecutor.WidgetExecutorSubsystem`（24。Click / Type / PressKey / Drag / Hover / Scroll / SelectOption / Focus / HitTest / Screenshot / ActivateWindow / ResizeWindow / CloseWindow / Touch / Mouse / Key / AnalogInput / GetInputState / ReleaseHeldInput）
- `EditorAppToolset.ShowObject`、`LevelToolset.SaveCurrentLevel`
- `SceneGraphEditorSubsystem`の`AddEntityTags` / `GetEntityTags` / `RemoveEntityTags` / `IsSceneGraphEnabled` / `ListAssetComponentTypes` / `SaveEntities`
- `ExportWidgetPreviewToPNG`、MVVMの拡張・プレビュー、`VerseFieldsToolset`のProperty Interface
- `MovieSceneVerseEventSectionExtensions`（シーケンサーのVerseイベントキー）
- `ValkyrieLocalizationToolset`（6）、`ValkyrieTeamToolset`（3）、`ValkyrieProject`の参照コンテンツ、`ValkyrieProjectSize.Get/SetProjectSizeSource`、`FortMcpBackendToolset`

移動は2つです。UMGのウィジェットアニメーション一式は、`WidgetAnimationToolset`から`WidgetBlueprintEditorSubsystem`へ移りました。ログは、`ConsoleToolset.LogsToolset`から`Engine.LogSubsystem`（4）へ移っています。

削除されたのは、`WidgetAnimationToolset`、`ConsoleToolset.LogsToolset`、`LevelToolset.LoadActors` / `UnloadActors`、MetaHuman / CaptureManagerの旧ツールセット（新しい名前に置き換え）です。また、`ObjectToolset.SetProperties`に`bOverrideUnchangedValues`という引数が付きました。効果はまだ確認していません。

次の新しいツールは、呼んで確かめました。作る → 変える → 読み戻す、を通しています。

- ウィジェットアニメーションは、`CreateWidgetAnimation` / `ListWidgetAnimations` / `SetWidgetAnimationLength` / `SetWidgetAnimationDisplayLabel` / `DuplicateWidgetAnimation` / `RenameWidgetAnimation` / `MoveWidgetAnimation` / `FindWidgetAnimation` / `RemoveWidgetAnimation`です。参照パスは`<WBP のパス>:<アニメーション名>`です。名前を変えるとパスも変わるので、Renameの後は`FindWidgetAnimation`で取り直してください。古い参照のまま呼ぶと「not valid WidgetAnimation」になります。
- `ExportWidgetPreviewToPNG`（PNGができます）、`CaptureWidgetThumbnail`、`WidgetExecutor.Screenshot`（画像を返します）と`GetInputState`。
- `EditorAppToolset.ShowObject`は、entityを渡すとビューポートで映してくれます。
- `ValkyrieProjectSize.SetProjectSizeSource`は、ステージングしていなくてもStagedを受け付けます。終わったらUploadedに戻しましょう。

逆に、条件つきのものや断られたものもあります。

- `SceneGraphEditorSubsystem.SaveEntities`は、レベルに直に置いたentityだと「has no file of its own」で断られます。自分のファイルを持つentityだけが対象です。
- entityの参照パスは`<レベル>:PersistentLevel.LevelEntity.LevelEntity.<entity 名>`です。`PersistentLevel.<名前>`では見つかりません。
- `VerseFieldsToolset.CreatePropertyInterface`は、「no factory creates Property Interfaces」で作れないプロジェクトがあります。そのため、変数系のツールは未検証です。
- `LevelSequenceEditorSubsystem.GetEmulatedNetworkMask` / `GetPlaybackContextOptions`は、SequencerでLevelSequenceを開いていないと断られます。

前の版で記録した読み取り系の呼び出しを同じ引数で呼び直しても、エラーの有無や戻り値の型・キーが変わったツールはありませんでした。

### 早見表（凡例: ○ 可 / △ 条件付き / × 不可 / ? 未検証）

「確度」列の意味は次のとおりです。

| 表記 | 意味 |
|---|---|
| **v44.10実行** | v44.10で呼んで確かめました（片側だけ確認） |
| **v44.00実行** | v44.00で呼んで確かめました（片側だけ確認） |
| **一覧のみ** | v44.00の一覧にツールがあることだけ確かめました（挙動はv43.xの実測か説明文） |
| **説明文のみ** | ツールの説明文に書かれていることで、実行していません |
| **v43.xの実測** | 旧ツールでの記録です。v44.00では未検証 |

#### ビルド・セッション・ログ

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| Verseのビルドと診断取得 | ○ | `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`。戻り値は診断の配列（severity / code / message / filePath / span）。Errorの項目が無ければ成功。直前のビルドの診断は`GetLastBuildDiagnostics`でも読めます（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)） | v44.00実行 |
| Verseファイルの書き込み/置換/削除 | ○ | `VerseSourceEditorSubsystem.WriteFile / Replace / Delete`。パスはVerseの仮想パス（`/<project>/Sub/Foo.verse`。ルートは`""`）。Undo保証なし → 事前にコミット。`Delete`は「.verseだけを含むフォルダ」を消せます。.verse以外（README.mdなど）があるフォルダは先にそれを消します。moduleフォルダをディスク上で改名するとエディタに古いファイルの項目が残り3000が出続ける → 古いファイルを一度作り直して`Delete`で消す（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)。v43.00の実測） | v44.00実行（Delete）／ 改名の件はv43.xの実測 |
| セッションの状態取得・変更反映 | △ | `SessionToolset.GetGameState / GetSessionStatus / PushChanges`。v43.xでは`bVerseOnly:true`が「Refresh command is not currently available」で断られることが多く、試合中の`PushChanges(bVerseOnly=false)`が「Timed out attempting to stop game before pushing!」で失敗したことがある → `StopSession` → `StartSession`（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)の「プレイセッション」） | 一覧のみ（挙動はv43.xの実測） |
| セッション開始（StartSession）でのゲーム内検証 | ○ | `StartSession`はタイムアウトを返すが起動は続き、約2分でゲームが自動で始まります。`GetSessionStatus`でConnectedを待ちます。VerseのPrintは`GetVerseOutput`（`cursor` / `runId`で差分）で読みます | 一覧のみ（挙動はv43.xの実測） |
| クライアント画面の撮影 | ○ | `SceneCaptureToolset.CaptureGameViewport`に`SessionToolset.ListClients`のclient_idを渡します（v43.xは`BeaconClientsToolset.ListClients`）。フォーカスを奪わずPNGが返ります（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。v44.00で`RecordViewport` / `StartViewportRecording`など録画のツールが増えました（→ 下のビューポート録画の行） | 一覧のみ |
| ローカルプレイヤーの状態取得 | ○ | `FortPlayerToolset.GetLocalPlayerState`に`SessionToolset.ListClients`のclientIdを渡します（無いと「No game viewport world is running.」）。返り値はpawn・location・rotation・velocity・controlRotation・worldTimeSeconds（UE座標） | v44.00実行 |
| プレイヤーの入力（キーを押す・押し続ける） | ○ | `InputToolset.ApplyInput`にclient_idと`request:{entries:[{key:{keyName:"SpaceBar"}, value:{x:1,y:0,z:0}}], durationSeconds}`を渡す（キーかアクションのどちらかです。値は0以外。通常の押下はx=1）。v44.00ではUEFNのプレイセッションのクライアントに届いた: SpaceBar 0.2秒でジャンプし（`GetLocalPlayerState`のzが約200上がった）、W 1秒で前へ歩きました。返り値の`mappedTo`に、そのキーが割り当たっている入力アクションの一覧が入ります。しゃがみ・ホットバー（1〜6・ホイール）・アクションの直接指定も効きます。視点の回転（MouseX / MouseY・右スティック）は効かず、Escapeで開いたメニューは閉じられません（MCPで読んだ位置とVerseのイベントで確認）。ウィンドウのフォーカスは要りません。UIのクリックは対象外（説明文） | v44.00実行 |
| 実機ログ取得 | △ | `SessionToolset.GetClientLogEntries`を正規表現（大文字小文字を区別しない）で絞ります。クライアント側のエンジン・ゲームのログで、Verseの`Print`とVerseの実行時エラーはサーバー側なので入りません（Verseの出力は`GetVerseOutput`）。`GetSessionStatus`がDisconnectedの間は取れません。エディタのログは下の行 | v44.00実行 |
| エディタのログを引く | ○ | v44.10: `Engine.LogSubsystem.GetLogEntries {logCategory, pattern, maxEntries, maxCharsPerEntry}`（`logCategory`は空で全カテゴリ）。失敗の理由（ローカライズの書き出しの失敗など）を調べるのに使えます。v44.00までは`ConsoleToolset.LogsToolset` | v44.10実行 |
| プロファイリング（タイミング/Verseインサイト/メモリ） | ? | SpatialProfiler / Insightsはどれもプレイ中のクライアントが要るため未検証。島の静的メモリ（公開時の予算との比較）はv44.00の`MemoryCalculationToolset`（GetSummary / ListSamples / GetPackageDetailsなど。Memory Calculationタブで計算済みの結果を読む） | 説明文のみ。公式ドキュメント（profiling-your-island-with-the-uefn-mcp）は、AIがSpatial Profiler・Timing Insights・Memory Snapshotを使い、実行中のプレイセッションが要る、としています。要確認: 同ドキュメントは「AIはMemory Calculationを開けないので公開メモリ予算は確かめられない」と書くが、v44.00の一覧には結果を読む`MemoryCalculationToolset`があります |
| プロジェクトを開く・閉じる・作る | ? | `ValkyrieProjectManager.OpenProject / CloseProject / CreateProject / ReloadProject`。説明文: 確認ダイアログを出さずに進みます。`CloseProject`は未保存の変更を保存しません。プレイセッション接続中は断られます。人の作業中のエディタでは呼びません | 説明文のみ |
| エディタのクラッシュ履歴 | ○ | `CrashDiagnosticsToolset.GetRecentCrashes`（`numberToRetrieve`）が新しい順にcrashGUId・時刻・メッセージ・種類（GPUCrashなど）を返します。詳細は`GetCrashDetails` | v44.00実行（GetRecentCrashes） |

#### Scene Graph（entity / component）

v44.00の`SceneGraphEditorSubsystem`は「ハンドル」を受け取ります。配置済みのものは`ListEntities`か`DescribeWorld`（MaxEntities 0）、prefabは`ListPrefabs` / `GetPrefab`で得て、作れるクラスはクラス一覧から得ます。prefabの中身のentityを渡すとprefab側を編集することになり、配置済みに届くのは`ApplyPrefabEdits`の後です。

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| entity作成 | △ | `SceneGraphEditorSubsystem.CreateEntity`。`entityClass`は`ListEntityClasses`のclassPath（素のentityは`/EntityFramework/_Verse/VNI/Entity.entity`。`/Script/...`の形は拒否）。`transform`は省略できません（`{}`なら原点）。v44.00では渡した名前の後ろに`_<英数字>_<数字>`が付きます（`McpProbe7` → `McpProbe7_uz2y…_1633878428`）。返り値のrefPathを使います。v44.00のリリースノートで、entity / prefabの名前はVerseの識別子の規則に従う（空白・先頭の数字は不可）と告知されています。親を指定したときのtransformは親相対です（v43.xの実測） | v44.00実行 |
| entityの改名・親の付け替え | ○ | `RenameEntity` / `ReparentEntity`。v43.xではどちらもentityのオブジェクトパスが変わり、返り値の新しい参照を使う必要がありました。`ReparentEntity`はワールドtransformを保ちました | 一覧のみ（挙動はv43.xの実測） |
| entityの作り直し（別クラス・別prefabに） | ○ | `ReplaceEntity`。削除＋追加で、新しいentityは別の名前（クラス名＋番号、例`entity3_…`）になり、元の名前は引き継ぎません。ワールドのtransformは保たれました。子・component・上書きは捨てられ、参照は付け直しが要ります（説明文）。元のrefPathはその後どのツールでも「not valid BaseEntity」になります | v44.00実行 |
| 置いてあるentityをprefab化 | ○ | `CreatePrefabFromEntities`に兄弟のルートentityを渡します。v43.xではインスタンス名が`Group_entityN`になり、中身はワールド位置を保ち、インスタンスのルートはグループの重心 | 一覧のみ（挙動はv43.xの実測） |
| entityパッケージの保存 | × → Python | v43.xでは`AssetToolset.SaveAsset` / `IsDirty`、`LevelToolset.SaveActor`はどれも「Asset does not exist」。`execute_python`で`get_dirty_content_packages() + get_dirty_map_packages()` → 自分の変更分だけか確かめて`save_packages(dirty, True)`（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)） | v43.xの実測 |
| prefabインスタンスの上書きの取り消し | △ | `ResetPrefabInstance`。v43.xでは後から足した子entityも消えました。`GetPrefabOverrides`で事前に確認します | 一覧のみ（挙動はv43.xの実測） |
| 構造の読み取り（まとめて） | ○ | `DescribeWorld` / `DescribePrefab`（entity・component・上書き・プロパティを1回で）、`DescribeArchetypeChain`（オブジェクトの元テンプレートの連なり）、`DescribePrefabPackingContext`（prefabの派生・参照元）、`GetEntityBounds` | 説明文のみ |
| entityのアウトライナーのフォルダ移動 | × | v44.00の一覧にもentity用のフォルダのツールはありません | 一覧のみ |
| transform設定 | △ | `SetEntityTransform`はワールド（transform componentが無ければ足す、と説明文）。v44.00でもtranslationだけ渡すと回転は0、スケールは1に戻った → 全部渡します。読み取りは`GetEntityTransform` | v44.00実行 |
| component追加/削除 | ○ | `AddComponent` / `RemoveComponent`。メッシュを見せるときは素の`mesh_component`ではなく、メッシュのアセット名で生成されたcomponentクラス（`ListComponentClasses`で名前検索）を付けます（説明文）。同じ`<final_super>`基底の派生2つ目は「Could not attach component」（[02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。v44.00のリリースノートで、componentの付け替え（作ったentity以外への追加・entity間の移動）はv44.00ではエラーログで、今後禁止されると告知されています | 一覧のみ |
| componentの @editable（数値・bool・文字列・enum・アセット参照・デバイス参照など） | △ | v44.00の一覧に`SetComponentProperty`はありません。componentを`ObjectToolset.ListProperties / GetProperties / SetProperties`のinstanceに渡します（`GetComponents`でcomponentを得る）。型ごとの書き方はv43.xの表（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）を、この経路で確かめ直します | 説明文のみ |
| @editableのデバイス参照（具体型） | △ | v43.xでは`SetComponentProperty`に`{"refPath":<アクタ>}`が通った例と「is not valid … for property」で拒否された例がありました（要確認）。`ObjectToolset.SetProperties`で欄に直接アクタを入れると拒否、`<field>.savedActor`に書くと通りました（v43.10）。どちらでも壊れない書き方: デバイスは **Verseタグで探す**（[04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)） | v43.xの実測 |
| @editableのデバイス参照（抽象型 / 配列） | × | 抽象型は「holds no instance」、配列は「not valid」。具体型の個別フィールドにします | v43.xの実測 |
| Verseクラスインスタンスの配列（`[]some_verse_class`）の要素追加 | × | 長さだけ増えて要素はnull | v43.xの実測 |
| 入れ子の @editable設定クラスの中の値 | △ | v43.xではサブオブジェクトに`ObjectToolset.SetProperties`なら書けました | v43.xの実測 |
| tag_componentのタグ | △ 読みのみ | v43.xでは一覧で空に見え、`__verse_0x5C685848_InternalTags`で読めました。書けません。説明文では「entityのタグはSceneGraphEditorSubsystemにある」とあるが、v44.00の一覧にタグ専用のツールは見当たりません | v43.xの実測 |
| prefabの作成・別prefabからの派生 | ○ | `CreatePrefab`。派生は`parentClass`に親prefabの生成クラス（`..._C`）。中身は親のrootEntityの下にentity・componentを足し、`ApplyPrefabEdits`で確定（Undo不可）。v43.xでは親の変更が子prefabの中身にも出ました | 一覧のみ（挙動はv43.xの実測） |
| prefabの親の差し替え（作成後） | × → Python | `ObjectToolset.SetProperties {"ParentClass":…}`は効きません。`execute_python`の`unreal.BlueprintEditorLibrary.reparent_blueprint(prefab, 新しい親の _C)`ならできました。旧い親から継いだentity・componentは外れます | v43.xの実測 |

#### 従来のデバイス（creative_device系）・アクタ

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| デバイス配置 | ○ | `CreativeDeviceSubsystem.ListDeviceAssets`でAssetPathを探し、`LevelToolset.AddToSceneFromAsset`（assetPathは文字列、`name`は必須、xformはtranslation / rotation / scale3D）。旧版の乗り物スポナー（スポーツカーのV1のアセット）はv44.00では「Could not load asset」。`AddToSceneFromClass`はプロジェクトのクラスフィルタで隠れたクラスを拒否します。`ListDeviceAssets`はエディタを開いた直後（アセットレジストリの読み込み中）は例外になるので、少し待ってやり直します（説明文） | v44.00実行 |
| Fortniteの小道具BP（`*_C`）の配置 | × → Python | v43.xでは`AddToSceneFromClass`は「excluded by the project's class filter」、`AddToSceneFromAsset`はBPのアセットを読めませんでした。`execute_python`で`EditorActorSubsystem.spawn_actor_from_class(unreal.load_class(None, "<パス>_C"), 位置, 回転)`なら置けました（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)）。v44.00の`AddToSceneFromClass`の説明文は「そのクラスを出すアセットがあればAddToSceneFromAssetで置けることがある」 | v43.xの実測 |
| Verseデバイスの @editable | ○ | `ObjectToolset.SetProperties`（valuesはJSON文字列）。説明文: 設定はデバイスの`Script`サブオブジェクトにあり、`GetProperties(device, ["Script"])`でそのパスを得て読み書きするか、`SetProperties(device, {"Script": {...}})`でデバイス越しに書きます。宣言した範囲は書き込み時に強制されます。`Script`がnullならVerseが未ビルド（Scriptを作らずビルドする）。v44.00実行: 小文字で始まる名前ではなく、Verseで書いた名前どおり（大文字小文字を区別）に書きます。アクタに直接書くと「no such property」。デバイス参照は`{"refPath": <置いたデバイスのアクタ>}`で入りました | v44.00実行 |
| 組み込みデバイスのオプション | ○ | `CreativeDeviceSubsystem.ListClassicDeviceOptions`（v44.00でnameFilter / categoryFilterが付いた）/ `SetClassicDeviceOption`（AllowedValuesの値）/ `GetClassicDeviceOptionValues`。説明文: 生のプロパティ書き込みより、こちらを使います（DetailsにInvalidと出る値が入ることがある）。v43.xではテレポーターの`Knob_TeleporterGroup`が書けました。v44.10: `ListClassicDeviceOptions`が各オプションに`defaultValue`と`bIsDefault`を返します。数値は`currentValue`をそのまま`SetClassicDeviceOption`に渡して通ります。アセット参照はこの往復ができません。仕掛けがコンポーネントに保存するユーザーオプションも一覧・読み取り・設定できるようになったことはリリースノートのみです（未検証） | v44.10実行（一部） |
| デバイスのオプション（ObjectToolsetで直接） | △ | v43.xではNPCスポナーの`spawnOnEnabled`などは書けたが`spawnCharacterAtGameStart`は書けませんでした。組み込みデバイスは上のツールを優先します | v43.xの実測 |
| イベント配線 | ○ | `CreativeDeviceSubsystem.GetBindingOptions`（sourceEvents / targetFunctionsを、詳細パネルの表示名で返します。例 スイッチ「On Turned On」、タイマー「Start」）→ `AddEventBinding`（同じ組を2回足してもエラーなし・1つのままです。無い名前は「has no bindable event named …」）→ `ListEventBindings`（**受け側**のデバイスに渡すと出ます。送り側に渡すと空）→ `RemoveEventBinding` | v44.00実行 |
| アクタにVerseタグを付ける | ○ | v44.00: `VerseTagsEditorSubsystem.AddActorTags`（最初の編集できるVerse Tag Markupに足し、無ければ作る、と説明文）/ `GetActorTags` / `FindActorsWithTags`。v43.10の手順（`ActorToolset.AddComponent`で`/Script/VerseTags.VerseTagMarkupComponent`を付け、`internalTags`を空 → 全リストの順に書く）はv44.00では要らない可能性があります（[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)の6） | 説明文のみ |
| 組み込みデバイスのアセットを選ぶオプション | △ ObjectToolset / Python | v43.xではシネマティックシーケンスデバイスのSequenceは`SetClassicDeviceOption`のAllowedValuesが空で選べず、`ObjectToolset.SetProperties`でアクタの`sequence`に`{"refPath": ...}`を書くと通りました。`execute_python`の`actor.set_editor_property("sequence", level_sequence)`でも入りました。v44.10でも`SetClassicDeviceOption`は拒否（「not an allowed value」）で、`ObjectToolset.SetProperties`は通ります | v43.xの実測（拒否とSetPropertiesはv44.10でも確認） |
| Island Settingsの読み書き | ○ | `ListClassicDeviceOptions` / `SetClassicDeviceOption`に`<レベル>:PersistentLevel.IslandSettings_0`を渡します。値はエディタの表示言語のラベル（[04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md)の4） | v43.xの実測（ツールはCreativeDeviceSubsystemに移動） |
| Audio Playerの音に自作のSoundWaveを入れる | × → Python | `SetClassicDeviceOption`は既製の音しか受け付けません（v44.10でも同じで、保存後も「not an allowed value」）。`execute_python`で`set_editor_property('Audio', sound_wave)`なら入りました（[03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)の7） | v43.xの実測 |
| `creative_prop_asset`の @editable | × 人が設定 | どの経路で書いても読み戻せるのに保存されませんでした。詳細パネルで人が入れる（[04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)の1。[McpEditableTypeMatrix](McpEditableTypeMatrix.md)の6） | v43.xの実測 |
| 乗り物スポナーの配置 | △ | v43.xでは旧版（V1）の配置がアクセスエラーを返しました（アクタは置かれる）。V2を使います | v43.xの実測 |
| アクタのラベル・アウトライナーフォルダ | ○ | `ActorToolset.SetLabel` / `GetLabel`（日本語も可。空白だけは「アクタ名を空にすることはできません」）、`LevelToolset.SetActorFolder`（`A/B`で入れ子、無ければ作ります。`""`でルートへ）/ `RenameFolder` / `DeleteFolder` | v44.00実行（SetLabel・GetLabel・SetActorFolder） |
| 任意クラスのアクタ配置 | △ | v43.xでは`AddToSceneFromClass`が禁止クラス（例`TargetPoint`）でも置けてしまい、Validationで初めて落ちました | v43.xの実測 |
| 外部アクタの保存 | △ | `LevelToolset.SaveActor`。新規外部アクタは「Asset does not exist」になった → エディタ保存 | v43.xの実測 |
| レイキャストで床高さ測定 | ○ | `LevelToolset.TraceWorld`（start / endはUE座標）。返り値は最初に当たった点までの**距離**（座標ではない）。当たらなければnull。床の高さはstart.z − 距離 | v44.00実行 |

#### アセット

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| メッシュの当たり判定を消す | ○ | `StaticMeshToolset.RemoveCollisions`（＋ `SetCollisionComplexity`）。同じアセットへ再インポートすると当たり判定が自動で付きます。v44.00の`StaticMeshToolset.ImportFile`には`bImportCollision`が付きました | 一覧のみ（挙動はv43.xの実測） |
| Export Localization（poへの書き出し） | ○（条件付き） | v44.10で`ValkyrieLocalizationToolset.ExportLocalization`が入り、MCPから書き出せます。先に`SetLocalizationSettings`が要り、Verseにコンパイルエラーがあると失敗し、未保存のアセット変更は入りません（[03_UI_Presentation/UITextLocalization](../03_UI_Presentation/UITextLocalization.md)） | v44.10実行 |
| 複製・移動・削除・再読込 | △ | `AssetToolset.Duplicate / Move / Delete / ReloadAsset`。v42系では`EP_*` prefabの複製・移動がValidationでinvalid class export、参照が残るものの削除はモーダルで停止しました | v43.x以前の実測 |
| 未ロードアセットの参照読み取り | △ | 読むとnull。`AssetToolset.LoadAsset`してから読みます | v43.xの実測 |
| 取り込み（メッシュ・テクスチャ・サウンド・カーブ・DataTable） | ○ | `StaticMeshToolset` / `TextureToolset` / `SoundWaveToolset` / `SkeletalMeshToolset` / `CurveTableToolset` / `DataTableToolset`の`ImportFile`。v44.00でどれも`bReplaceExisting` / `bSave`が付きました。v43.xではSceneCaptureToolsetで撮ったPNGが「Import produced no assets」になり、エディタのPythonの`unreal.AssetImportTask`（`automated=True`・`replace_existing=True`）で取り込めました。UI用は取り込み後に`TC_EDITOR_ICON`・`TEXTUREGROUP_UI`・`TMGS_NO_MIPMAPS`。Verseのアセットクラス`T_*`はBuildAll後に出ます | 一覧のみ（挙動はv43.xの実測） |
| 作成・取り込み先のフォルダ指定 | △ | v44.10では`CreateNiagaraSystem`（`assetPath`）・`StaticMeshToolset.ImportFile`（`folderPath`）・`CreatePrefab`（`folderPath`）とも、`/<プロジェクト>/...`で始まるパスで作れました。`_Check`のようにルートを付けないと、prefabはプロジェクトのルートの下と解釈されたが、Niagaraは「valid package nameにならない」、取り込みは「valid asset rootsの外」でエラー。**ルートから書く**。OBJの取り込みは、指定した名前のStaticMeshのほかに、OBJの中の名前のアセットも返しました | v44.10実行 |
| アセットの意味検索 | ○ | `SemanticSearchToolset.Search`（`query`・`classFilter`・`pathRegexes`は空配列でも省略不可、`k`）。英語の文で探すと、アセットごとの画像の説明文（caption）とタグが付いて返ります（"timer device" でタイマーと時計のデバイスが上位）。最初の1回は約6秒 | v44.00実行（Search） |
| マテリアル作成・グラフ編集 | ○ | `MaterialToolset`（CreateMaterial / AddExpression / ConnectExpressions / ConnectToOutput / Recompile / GetStatistics）。ノードのプロパティは`ObjectToolset.SetProperties`。まとめて流すなら`execute_python`の中から`call_tool`で呼びます（v43.xでは`ProgrammaticToolset.execute_tool_script`で1呼び出しにまとめていた）。負荷は`MaterialCostToolset.GetCost`でも読めます | 一覧のみ（挙動はv43.xの実測） |
| skeletonの差し替え / スケルタルメッシュ | △ | `SkeletalMeshToolset.ImportFile`（FBX。skeletonを渡せば既存に結合）、ソケット・マテリアル・ボーン情報、`PhysicsAssetToolset`は ○。既存のスケルタルメッシュはFindAssetsがクラスフィルタで拒否した。v44.00のリリースノート: Skeletal Meshをmesh componentにする設定をONにするとasset名が`SK_X_asset`になります | v43.xの実測 |

#### UMG（Widget Blueprint）

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| Verseフィールド追加 | △ | `VerseFieldsToolset.AddVerseField` → `WidgetBlueprintEditorSubsystem.CompileWidgetBlueprint` → `BuildAll`でdigestに反映。新規WBPは開いてCompile / 保存しないと再起動後に消えました | 一覧のみ（挙動はv43.xの実測） |
| ウィジェット追加 | △ | `WidgetBlueprintEditorSubsystem.CreateAndAddWidget`（v43.xの`AddWidget`）。v43.xでは`UEFN_TextBlock`などBP派生は追加できず、Imageを置いて`ReplaceWidgetWithTemplate`（`/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`）にしました。HorizontalBoxは候補に出ずStackBox(Orient_Horizontal)（[McpUmgWidgetWorkflow](McpUmgWidgetWorkflow.md)） | 一覧のみ（挙動はv43.xの実測） |
| SizeBoxのWidthOverride / HeightOverride | × → Python | `ObjectToolset.SetProperties`は許可リストで拒否。UEFN Pythonの`set_width_override()` / `set_height_override()`で設定できました | v43.xの実測 |
| message型Verseフィールドの既定値 | × | `AddVerseField` / `EditVerseField`のdefaultValueを渡しても空のままです。実行時にVerseから書き込みます | v43.xの実測 |
| `description_component`の名前・説明（`message`型） | × 読めず書けない | v43.00〜v43.12で同じです。失敗した書き込みでもパッケージがdirtyになります（[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)の6） | v43.xの実測 |
| プロパティバインド（変換付き含む） | ○ | `MVVMToolset.CreateViewBinding`。`conversionName`はクラス名/関数名だけで指定（フルパスだと変換なしで作られる）。v44.00で引数の順が変わり、`sourceContext` / `destinationContext`が後ろに回りました（名前で渡せば影響なし） | 一覧のみ（挙動はv43.xの実測） |
| 変換関数のピン（反転など）の値 | × | Verse側に反転済みboolを用意 | v43.xの実測 |
| ボタン → Verse event配線（引数なし） | △ | `CreateViewEventBinding`に`destinationContext=null`・`destinationPropertyPath=<event名>`。実機での押下確認は無しです（[McpUmgWidgetWorkflow](McpUmgWidgetWorkflow.md)） | v43.xの実測 |
| event引数値（savedPins）の設定 | × | 人が配線したWBPを`AssetToolset.Duplicate`で複製 | v43.xの実測 |
| UMGアニメーションのトラック・キー | ○ | `WidgetAnimationToolset`（v44.10では`WidgetBlueprintEditorSubsystem`へ移動）でアニメとバインドを作り、キーは`SequencerScripting.*`（`MovieSceneBindingExtensions.AddTrack` → `MovieSceneTrackExtensions`でセクション → `MovieSceneSectionExtensions.AddFloatKey`など）で打ちます（説明文: Widgetアニメにもそのまま効く）。v43.xでは`animation_toolset`の`add_track_to_binding` → `add_section` → `add_key_float`で確認 | 一覧のみ |
| WBPの画像取得 | ○ | `SemanticSearchToolset.RenderToolset.RenderAsset`にWBPを渡すと、コンパイル済みのウィジェットが画像（最大1024px）で返ります。コンパイルするまで編集は映りません | v43.xの実測 |
| 実行中のUIの部品を探す | △ | `WidgetFinder.WidgetFinderSubsystem`（StartService → Query / WaitForQuery / Highlight → StopService）。`StartService`直後は部品0件で、数秒待つとQueryが当たります。v44.00で見えたのはエディタ自身のSlate（別プロセスのプレイセッションのゲーム画面は対象外とみられる）。文法は`GetQuerySyntax`。状態は`GetServiceStatus` | v44.00実行（エディタのみ） |

#### エディタ表示・画像

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| ビューポート撮影 | ○ | `SceneCaptureToolset.CaptureEditorViewport`（`captureTransform`でカメラを動かさず任意位置からです。カメラと表示フラグは戻る、と説明文）、`EditorAppToolset.CaptureEditorImage` | 一覧のみ |
| ビューポート録画 | ○ | `SceneCaptureToolset.RecordViewport`（`options.source`は`EditorViewport`か`GameViewport`。GameViewportは`ListWorlds`のworldが要ります。`maxResolution` / `frameRate`、`durationSeconds`）。終わるとmp4のパス・解像度・フレーム数・実際のフレームレートを返します。エディタのビューポート2秒・10fps指定で、実際は約5.5fpsだった / `StartViewportRecording` / `StopViewportRecording` | v44.00実行（RecordViewport・EditorViewport） |
| ビューモード変更 | ○ | `EditorAppToolset.SetViewportViewMode`（`VMI_Unlit` / `VMI_Lit`など。不正な値はエラーに有効な値の一覧が入る）。取得ツールは無いので最後に`VMI_Lit`に戻します | v44.00実行 |
| アセットエディタを開く | ○ | `EditorAppToolset.OpenEditorForAsset` | 一覧のみ |
| Sequencerの編集 | ○ | v44.00: 作成は`LevelSequenceEditorBlueprintLibrary.CreateLevelSequence`、開くのは`LevelSequenceEditorSubsystem.OpenLevelSequenceAsync`、アクタは`AddActors`、トラック・セクション・キーは`SequencerScripting.*`、Control Rigは`ControlRigSequencerEditorLibrary`。v43.xの`animation_toolset`での実測（開いていないと多くがerror、EventTrack・条件・カスタムバインディング・spawnableはクラスフィルタで不可、Control Rigはアセットが無く不可）はv44.00で確かめ直します（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)） | 一覧のみ |
| PCGグラフの作成・ボリューム配置・生成 | ○ | v44.00は`PCGEditor.PCGEditorSubsystem`と`PCGToolset.PCGToolset`が並びます。`ExecuteGraphInstance`の引数は`executionSource`（v43.xは`pCGVolume`）で、予約して直ちに返る → `WaitForGraphInstance`をawait（説明文）。v43.xの実測: 「ポイントを作成」の座標は既定でワールド基準 → `coordinateSpace: LocalComponent`、生成物はボリュームのアウトライナーフォルダに入らない、ボリュームを消すと生成物も消える（[PcgAndSceneGraph](PcgAndSceneGraph.md)） | 一覧のみ |
| PCGでentityを作る | △ | v43.xでは「スタティックメッシュエンティティを追加」はプロジェクトに読み込んだメッシュだけです。組み込みメッシュは何も作られません（[PcgAndSceneGraph](PcgAndSceneGraph.md)）。v44.10ではこのノードが`Spawn Static Mesh Entities`に置き換わりました。置き換え後も同じ制限かは未検証 | v43.xの実測 |
| PCGの生成物に手でcomponent・@editableを足す | △ | 付けられるが、Regenerateでentityは全部作り直され、手で足したものは消える → 生成物には手を足しません | v43.xの実測 |
| シーンキャプチャ（オフスクリーン撮影） | △ | `SceneCaptureToolset.Capture`。v43.xではLit / BaseColor / HDRは撮れ、ShaderComplexityは空の画像。エディタ専用の表示や3D UMGの看板は写りません（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)、[TransparentIconCapture](TransparentIconCapture.md)） | v43.xの実測 |
| PCGのネイティブノードの一覧・指定 | △ | `ListNativeNodes`はエディタの表示言語の名前を返しました（日本語エディタで「ウェイト」等）。ノード名はハードコードせず一覧から取ります（[PcgAndSceneGraph](PcgAndSceneGraph.md)の4） | v43.xの実測 |
| ゲームプレイタグの一覧 | △ | `GameplayTagsToolset.ListTags`は`parentTag:""`だと大量（数万件）が返り、ルート付近の名前が崩れました。親を指定して辿ります。Verseのタグは`VerseTagsEditorSubsystem.ListTags` | v43.xの実測 |
| MetaSound / カーブアトラス / プレイヤーステート | △ | カーブアトラスは ○。MetaSoundは組み込みソースのプリセット作成・既定値設定まで ○、`BuildToAsset`は失敗 | v43.xの実測 |
| GeometryTools（DynamicMeshに形状を足す） | × | 対象のDynamicMeshComponent / DynamicMeshActorがクラスフィルタで作れません | v43.xの実測 |
| PCGのスプライン描画（DrawSpline） | × | タイムアウトし、エディタが描画モードのまま残る → `SetEditorMode EM_Default` | v43.xの実測 |

#### Python

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| MCPから`unreal`モジュールを使うPythonを実行 | ○ | `PythonScriptingTools.execute_python`。引数は`{"script":{"language":"Python","content":…}}`。v44.00では**最後の式の値が返る**（文字列はそのまま、それ以外はJSON）。`print`はOutput Log（LogPython）に行き結果に入りません。`import`は最上位だけです。`time.sleep` / `subprocess.run` / `requests.get`などの同期の待ちは実行前にはじかれます。`await`は最上位で使えます。会話ごとに最初に`read_me`を読む決まりです（[UefnPythonBasics](UefnPythonBasics.md)） | v44.00実行 |
| 複数のツール呼び出しを1回にまとめる | ○ | v44.00では`execute_python`の中から`call_tool`で他のツールを呼びます（ツールセットの説明文）。v43.xの`ProgrammaticToolset.execute_tool_script`はv44.00の一覧にありません | 説明文のみ |
| `unreal` API・ツールの説明を調べる | ○ | `get_symbol`（ツールセット・ツール・型・メンバーの説明）/ `search_symbols`（v44.00で`match` / `kinds` / `accepts` / `returns`で絞れるようになった）。v43.xの`grep_stubs`はありません | 一覧のみ |
| プロジェクトのPythonを有効にする | △ | `ValkyriePythonToolset.EnablePythonForMainProject`。説明文: 確認なしで有効になり、起動スクリプトを含むプロジェクトのPythonが走る → ユーザーがはっきり求めたときだけ呼びます | 説明文のみ |
| PythonでToolsetを自作 | × | 経路なし（v42系）。v43.12には部品（`unreal.ToolsetDefinition`・`toolset_registry.tool_call`・`@unreal.uclass`）があるが、作れるか・MCPから見えるかは未検証（[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)の8） | 未検証 |
| AgentSkillToolset | ○ | `ListSkills` / `GetSkills` / `CreateSkill` / `UpdateSkill`。プロジェクト内のアセットとして作られます。作成・更新はユーザーの許可を得てからです。v44.00では`CanvasToolset`の説明文が、このツールで手順のスキルを読んでから使うよう求めています | 一覧のみ（挙動はv43.xの実測） |

### 「不可」を前提にした設計

`@editable`は、MCPで書ける型に寄せておくのがオススメです。数値・bool・文字列・enum・構造体・アセット参照・entity / component参照・具体型デバイスです。配列は、entity以外には使わないようにします（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)、[McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)）。

書けない値は、スクリプトが「エディタ作業リスト」として出して、再実行で埋まったかを確認します。

## やってしまいがちなこと

素のUE向けMCPの資料や古いメモのツール名を、そのまま使わないようにします。v44.00には、`VerseToolset` / `DeviceToolset` / `EntityToolset` / `PrefabToolset` / `UMGToolSet` / `ProgrammaticToolset` / `BeaconClientsToolset`はありません。

「ツールが成功を返した」を「設定された」と読み替えるのも避けましょう。古い「できない」メモを根拠に、新しいツールセットを確かめず手作業へ回すのも同じです（逆もあります）。

## 確認したこと
- 片側だけ確認（v44.00 MCP実行）: 判定の手順にある入口のツール。
- v44.00のMCP一覧: ツールセットの地図。
- v44.10のMCP一覧: 追加と移動の差分。
- 片側だけ確認（v44.10エディタ）: 呼んで確かめた新しいツールと、読み取り系の呼び出し直し。
- 公式ドキュメント（v44.10のリリースノート）: MCP側の指示がScene Graphを優先させる件。
- 早見表の各行は、表の「確度」列のとおりです。説明文のみと書いた行は未検証です。

## 関連
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
- [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)
