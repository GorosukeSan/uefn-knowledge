# MCP でできること / できないこと（一覧表）

> 要約: UEFN 公式 MCP（Toolset）で何が自動化でき、何が人のエディタ作業になるかの早見表。作業計画を立てる前、@editable の型を決める前に必ず見る。v44.00 でツールセットが大きく組み替わった（Verse のソースとビルド → `SolarisEditor.VerseSourceEditorSubsystem`、デバイス → `CreativeDeviceTools` ＋ `LevelToolset.AddToSceneFromAsset` ＋ `ObjectToolset`、entity / prefab → `EntityEditor.SceneGraphEditorSubsystem`、UMG → `UMGEditor.*`、Sequencer → `LevelSequenceEditor.*` / `SequencerScripting.*`）。表の「確度」列が「v43.x の実測」の行は、移動先のツールで同じ挙動かを確かめてから使う。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の MCP 一覧と実行、v43.x の実測。「確度」列を参照）

## 問題 / 背景
- MCP のツールは「成功」を返しても値が入っていない、保存されない、Validation で落ちる、ということがある。できる/できないを知らずに進めると、作業の途中で人の手作業に戻すことになる。
- ツールセットの顔ぶれと名前は UEFN のバージョンで変わる。v43.10 → v44.00 では多数のツールが増え、多数が消えた。古いメモのツール名はそのまま使えないことが多い。
- 素の UE 向け MCP 資料・プラグインの記述は UEFN に当てはまらないものが多い。

## 解決策

### 判定の手順
1. 作業前にスキーマを確かめる。v44.00 の入口のツールは `list_toolsets` / `describe_toolsets`（名前の配列と `include_schemas`）/ `describe_tools` / `call_tool`（片側だけ確認（v44.00 MCP 実行））。`unreal` の API やツールの説明は `PythonScriptingTools.get_symbol` / `search_symbols` でも引ける。ツール名・引数を推測しない（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。
2. 下表で「不可」の操作は、最初からエディタ作業リストに載せる（[AutomationDecisionPolicy](AutomationDecisionPolicy.md)）。
3. 「可」でも書き込みは必ず読み戻す（[McpWriteVerification](McpWriteVerification.md)）。

### ツールセットの地図（v44.00）
数はツールの数（v44.00 の MCP 一覧）。

| 役割 | v44.00 のツールセット | v43.x での名前 |
|---|---|---|
| 入口 | `list_toolsets` / `describe_toolsets` / `describe_tools` / `call_tool` | `list_toolsets` / `describe_toolset`（単数）/ `call_tool` |
| Verse のソースとビルド | `SolarisEditor.VerseSourceEditorSubsystem`（14: BuildAll、GetLastBuildDiagnostics、GetProjectInfo、GetWorkspaceFolders、ReadFile / WriteFile / Replace / Delete / Move / Copy / ListFiles / FileTree / SearchFiles / CreateDirectory） | `VerseToolset.VerseToolset`（Grep は SearchFiles に） |
| デバイスの配置 | `EditorToolset.LevelToolset.AddToSceneFromAsset`（assetPath は `ListDeviceAssets` の AssetPath） | `DeviceToolset.PlaceDevice` |
| デバイスのカタログ・組み込みデバイスのオプション・イベント配線 | `CreativeDeviceTools.CreativeDeviceSubsystem`（8: ListDeviceAssets、ListClassicDeviceOptions、GetClassicDeviceOptionValues、SetClassicDeviceOption、GetBindingOptions、AddEventBinding、RemoveEventBinding、ListEventBindings） | `ValkyrieFortniteToolset.DeviceToolset` |
| Verse デバイスの @editable | `EditorToolset.ObjectToolset.SetProperties` / `GetProperties`（値は JSON 文字列。設定は `Script` サブオブジェクトにある） | `DeviceToolset.ListDeviceProperties` / `Get/SetDeviceProperty` |
| entity・prefab | `EntityEditor.SceneGraphEditorSubsystem`（28。ListEntities、DescribeWorld、DescribePrefab、DescribeArchetypeChain / Graph、GetEntityBounds、ReplaceEntity などが増えた） | `ValkyrieToolset.EntityToolset` / `PrefabToolset` |
| component の値 | v44.00 の一覧に `SetComponentProperty` / `GetComponentProperty` / `ListComponentProperties` は無い。component を `ObjectToolset` の instance に渡す形になる（説明文のみ） | `EntityToolset.Get/SetComponentProperty` |
| アクタの Verse タグ | `VerseTagsEditor.VerseTagsEditorSubsystem`（AddActorTags / RemoveActorTags / GetActorTags / FindActorsWithTags / ListTags） | `ActorToolset.AddComponent` ＋ `ObjectToolset` の手作業 |
| UMG | `UMGEditor.WidgetBlueprintEditorSubsystem`（20。AddWidget は CreateAndAddWidget に）/ `UMGEditor.UMGDebuggerSubsystem` | `UMGToolSet.UMGToolSet` / `UMGDebugToolSet` |
| Sequencer | `LevelSequenceEditor.*`（2 つ、103）、`SequencerScripting.*`（12、139）、`SequencerScriptingEditor.SequencerToolsFunctionLibrary`、`ControlRigEditor.ControlRigSequencerEditorLibrary`（228） | `animation_toolset.toolsets.*`（7 つ） |
| PCG | `PCGEditor.PCGEditorSubsystem`（43）と `PCGToolset.PCGToolset`（32）が並ぶ | `PCGToolset.PCGToolset` |
| プレイセッション | `ValkyrieFortniteToolset.SessionToolset`（10。ListClients がここに） | 同じ ＋ `BeaconClientsToolset.ListClients` |
| エディタ内 Python | `editor_toolset.toolsets.python_scripting.PythonScriptingTools`（execute_python / read_me / get_symbol / search_symbols） | 同じ（grep_stubs あり）＋ `ProgrammaticToolset.execute_tool_script` |
| プロジェクト | `ValkyrieEditor.ValkyrieProjectManager`（開く・閉じる・作る・再読み込み）、`ValkyrieProject`（参照コンテンツ）、`ValkyrieProjectSize` | — |
| 入力 | `InputToolset.InputToolset`（ApplyInput / IsInputApplied） | — |
| メモリ | `ValkyrieFortniteToolset.MemoryCalculationToolset`（Memory Calculation タブの結果を読む） | — |
| 削除 | `QuestEditorAssistant.QuestEditorToolset`、`BeaconClientsToolset`、`ProgrammaticToolset`、上の旧名すべて | |
| そのほか新規 | `CanvasToolset.*`、`SemanticSearchToolset.SemanticSearchToolset`（アセットの意味検索）、`WidgetFinder.WidgetFinderSubsystem`、`BYOKGenericProvider`、`CrashDiagnosticsToolset`、`Forge.ForgeToolset`、`MeshPartitionEditor`、`DoodleEditor`、`DataflowEditor`、`OptimusScripting`、`RigMapperEditor.*`、`MetaHuman*`、`CaptureManagerToolset.*` | — |

- 変わらず残ったもの: `EditorToolset.*`（Actor / Asset / EditorApp / Level / Material / MaterialInstance / Object / StaticMesh / SkeletalMesh / Texture など）、`ConsoleToolset.LogsToolset`、`SceneCaptureToolset`（録画のツールが増えた）、`MVVMToolset`、`VerseFieldsToolset`、`WidgetAnimationToolset`、`WidgetStaticAnalysisToolset`、`NiagaraToolsets.*`、`MetaSoundToolset`、`FortPlayerToolset`、`ToolsetRegistry.AgentSkillToolset`、`ValkyrieRevisionControl`、`ValkyriePythonToolset`、`SpatialProfilerToolset`、`InsightsToolset.*`、`PhysicsToolsets`、`geometry_toolset`。
- 説明文の中で `SlateInspectorToolset` が案内されるが、v44.00 の一覧には無い。

### 早見表（凡例: ○ 可 / △ 条件付き / × 不可 / ? 未検証）
「確度」列: **v44.00 実行** = v44.00 で呼んで確かめた（片側だけ確認）。**一覧のみ** = v44.00 の一覧にツールがあることだけ確かめた（挙動は v43.x の実測か説明文）。**説明文のみ** = ツールの説明文に書かれていることで、実行していない（未検証）。**v43.x の実測** = 旧ツールでの記録で、v44.00 では未検証。

#### ビルド・セッション・ログ
| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| Verse のビルドと診断取得 | ○ | `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`。戻り値は診断の配列（severity / code / message / filePath / span）。Error の項目が無ければ成功。直前のビルドの診断は `GetLastBuildDiagnostics` でも読める（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)） | v44.00 実行 |
| Verse ファイルの書き込み/置換/削除 | ○ | `VerseSourceEditorSubsystem.WriteFile / Replace / Delete`。パスは Verse の仮想パス（`/<project>/Sub/Foo.verse`。ルートは `""`）。Undo 保証なし → 事前にコミット。`Delete` は「.verse だけを含むフォルダ」を消せる。.verse 以外（README.md など）があるフォルダは先にそれを消す。module フォルダをディスク上で改名するとエディタに古いファイルの項目が残り 3000 が出続ける → 古いファイルを一度作り直して `Delete` で消す（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)。v43.00 の実測） | v44.00 実行（Delete）／ 改名の件は v43.x の実測 |
| セッションの状態取得・変更反映 | △ | `SessionToolset.GetGameState / GetSessionStatus / PushChanges`。v43.x では `bVerseOnly:true` が「Refresh command is not currently available」で断られることが多く、試合中の `PushChanges(bVerseOnly=false)` が「Timed out attempting to stop game before pushing!」で失敗したことがある → `StopSession` → `StartSession`（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) の「プレイセッション」） | 一覧のみ（挙動は v43.x の実測） |
| セッション開始（StartSession）でのゲーム内検証 | ○ | `StartSession` はタイムアウトを返すが起動は続き、約 2 分でゲームが自動で始まる。`GetSessionStatus` で Connected を待つ。Verse の Print は `GetVerseOutput`（`cursor` / `runId` で差分）で読む | 一覧のみ（挙動は v43.x の実測） |
| クライアント画面の撮影 | ○ | `SceneCaptureToolset.CaptureGameViewport` に `SessionToolset.ListClients` の client_id を渡す（v43.x は `BeaconClientsToolset.ListClients`）。フォーカスを奪わず PNG が返る（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。v44.00 で `RecordViewport` / `StartViewportRecording` など録画のツールが増えた（→ 下のビューポート録画の行） | 一覧のみ |
| ローカルプレイヤーの状態取得 | ○ | `FortPlayerToolset.GetLocalPlayerState` に `SessionToolset.ListClients` の clientId を渡す（無いと「No game viewport world is running.」）。返り値は pawn・location・rotation・velocity・controlRotation・worldTimeSeconds（UE 座標） | v44.00 実行 |
| プレイヤーの入力（キーを押す・押し続ける） | ○ | `InputToolset.ApplyInput` に client_id と `request:{entries:[{key:{keyName:"SpaceBar"}, value:{x:1,y:0,z:0}}], durationSeconds}` を渡す（キーかアクションのどちらか。値は 0 以外。通常の押下は x=1）。v44.00 では UEFN のプレイセッションのクライアントに届いた: SpaceBar 0.2 秒でジャンプし（`GetLocalPlayerState` の z が約 200 上がった）、W 1 秒で前へ歩いた。返り値の `mappedTo` に、そのキーが割り当たっている入力アクションの一覧が入る。ウィンドウのフォーカスは要らない。UI のクリックは対象外（説明文） | v44.00 実行 |
| 実機ログ取得 | △ | `SessionToolset.GetClientLogEntries` を正規表現（大文字小文字を区別しない）で絞る。クライアント側のエンジン・ゲームのログで、Verse の `Print` と Verse の実行時エラーはサーバー側なので入らない（Verse の出力は `GetVerseOutput`）。`GetSessionStatus` が Disconnected の間は取れない。エディタのログは `ConsoleToolset.LogsToolset.GetLogEntries` | v44.00 実行 |
| プロファイリング（タイミング/Verse インサイト/メモリ） | ? | SpatialProfiler / Insights はどれもプレイ中のクライアントが要るため未検証。島の静的メモリ（公開時の予算との比較）は v44.00 の `MemoryCalculationToolset`（GetSummary / ListSamples / GetPackageDetails など。Memory Calculation タブで計算済みの結果を読む） | 説明文のみ |
| プロジェクトを開く・閉じる・作る | ? | `ValkyrieProjectManager.OpenProject / CloseProject / CreateProject / ReloadProject`。説明文: 確認ダイアログを出さずに進む。`CloseProject` は未保存の変更を保存しない。プレイセッション接続中は断られる。人の作業中のエディタでは呼ばない | 説明文のみ |
| エディタのクラッシュ履歴 | ○ | `CrashDiagnosticsToolset.GetRecentCrashes`（`numberToRetrieve`）が新しい順に crashGUId・時刻・メッセージ・種類（GPUCrash など）を返す。詳細は `GetCrashDetails` | v44.00 実行（GetRecentCrashes） |

#### Scene Graph（entity / component）
v44.00 の `SceneGraphEditorSubsystem` は「ハンドル」を受け取る。配置済みは `ListEntities` か `DescribeWorld`（MaxEntities 0）、prefab は `ListPrefabs` / `GetPrefab`、作れるクラスはクラス一覧から得る（説明文）。prefab の中身の entity を渡すと prefab 側を編集し、配置済みに届くのは `ApplyPrefabEdits` の後。

| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| entity 作成 | △ | `SceneGraphEditorSubsystem.CreateEntity`。`entityClass` は `ListEntityClasses` の classPath（素の entity は `/EntityFramework/_Verse/VNI/Entity.entity`。`/Script/...` の形は拒否）。`transform` は省略できない（`{}` なら原点）。v44.00 では渡した名前の後ろに `_<英数字>_<数字>` が付く（`McpProbe7` → `McpProbe7_uz2y…_1633878428`）。返り値の refPath を使う。v44.00 のリリースノートで、entity / prefab の名前は Verse の識別子の規則に従う（空白・先頭の数字は不可）と告知されている。親指定時 transform は親相対（v43.x の実測） | v44.00 実行 |
| entity の改名・親の付け替え | ○ | `RenameEntity` / `ReparentEntity`。v43.x ではどちらも entity のオブジェクトパスが変わり、返り値の新しい参照を使う必要があった。`ReparentEntity` はワールド transform を保った | 一覧のみ（挙動は v43.x の実測） |
| entity の作り直し（別クラス・別 prefab に） | ○ | `ReplaceEntity`。削除＋追加で、新しい entity は別の名前（クラス名＋番号、例 `entity3_…`）になり、元の名前は引き継がない。ワールドの transform は保たれた。子・component・上書きは捨てられ、参照は付け直しが要る（説明文）。元の refPath はその後どのツールでも「not valid BaseEntity」になる | v44.00 実行 |
| 置いてある entity を prefab 化 | ○ | `CreatePrefabFromEntities` に兄弟のルート entity を渡す。v43.x ではインスタンス名が `Group_entityN` になり、中身はワールド位置を保ち、インスタンスのルートはグループの重心 | 一覧のみ（挙動は v43.x の実測） |
| entity パッケージの保存 | × → Python | v43.x では `AssetToolset.SaveAsset` / `IsDirty`、`LevelToolset.SaveActor` はどれも「Asset does not exist」。`execute_python` で `get_dirty_content_packages() + get_dirty_map_packages()` → 自分の変更分だけか確かめて `save_packages(dirty, True)`（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)） | v43.x の実測 |
| prefab インスタンスの上書きの取り消し | △ | `ResetPrefabInstance`。v43.x では後から足した子 entity も消えた。`GetPrefabOverrides` で事前に確認する | 一覧のみ（挙動は v43.x の実測） |
| 構造の読み取り（まとめて） | ○ | `DescribeWorld` / `DescribePrefab`（entity・component・上書き・プロパティを 1 回で）、`DescribeArchetypeChain`（オブジェクトの元テンプレートの連なり）、`DescribePrefabPackingContext`（prefab の派生・参照元）、`GetEntityBounds` | 説明文のみ |
| entity のアウトライナーのフォルダ移動 | × | v44.00 の一覧にも entity 用のフォルダのツールは無い | 一覧のみ |
| transform 設定 | △ | `SetEntityTransform` はワールド（transform component が無ければ足す、と説明文）。v44.00 でも translation だけ渡すと回転は 0、スケールは 1 に戻った → 全部渡す。読み取りは `GetEntityTransform` | v44.00 実行 |
| component 追加/削除 | ○ | `AddComponent` / `RemoveComponent`。メッシュを見せるときは素の `mesh_component` ではなく、メッシュのアセット名で生成された component クラス（`ListComponentClasses` で名前検索）を付ける（説明文）。同じ `<final_super>` 基底の派生 2 つ目は「Could not attach component」（[02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。v44.00 のリリースノートで、component の付け替え（作った entity 以外への追加・entity 間の移動）は v44.00 ではエラーログで、今後禁止されると告知されている | 一覧のみ |
| component の @editable（数値・bool・文字列・enum・アセット参照・デバイス参照など） | △ | v44.00 の一覧に `SetComponentProperty` は無い。component を `ObjectToolset.ListProperties / GetProperties / SetProperties` の instance に渡す（`GetComponents` で component を得る）。型ごとの書き方は v43.x の表（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）を、この経路で確かめ直す | 説明文のみ |
| @editable のデバイス参照（具体型） | △ | v43.x では `SetComponentProperty` に `{"refPath":<アクタ>}` が通った例と「is not valid … for property」で拒否された例があった（要確認）。`ObjectToolset.SetProperties` で欄に直接アクタを入れると拒否、`<field>.savedActor` に書くと通った（v43.10）。どちらでも壊れない書き方: デバイスは **Verse タグで探す**（[04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)） | v43.x の実測 |
| @editable のデバイス参照（抽象型 / 配列） | × | 抽象型は「holds no instance」、配列は「not valid」。具体型の個別フィールドにする | v43.x の実測 |
| Verse クラスインスタンスの配列（`[]some_verse_class`）の要素追加 | × | 長さだけ増えて要素は null | v43.x の実測 |
| 入れ子の @editable 設定クラスの中の値 | △ | v43.x ではサブオブジェクトに `ObjectToolset.SetProperties` なら書けた | v43.x の実測 |
| tag_component のタグ | △ 読みのみ | v43.x では一覧で空に見え、`__verse_0x5C685848_InternalTags` で読めた。書けない。説明文では「entity のタグは SceneGraphEditorSubsystem にある」とあるが、v44.00 の一覧にタグ専用のツールは見当たらない | v43.x の実測 |
| prefab の作成・別 prefab からの派生 | ○ | `CreatePrefab`。派生は `parentClass` に親 prefab の生成クラス（`..._C`）。中身は親の rootEntity の下に entity・component を足し、`ApplyPrefabEdits` で確定（Undo 不可）。v43.x では親の変更が子 prefab の中身にも出た | 一覧のみ（挙動は v43.x の実測） |
| prefab の親の差し替え（作成後） | × → Python | `ObjectToolset.SetProperties {"ParentClass":…}` は効かない。`execute_python` の `unreal.BlueprintEditorLibrary.reparent_blueprint(prefab, 新しい親の _C)` ならできた。旧い親から継いだ entity・component は外れる | v43.x の実測 |

#### 従来のデバイス（creative_device 系）・アクタ
| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| デバイス配置 | ○ | `CreativeDeviceSubsystem.ListDeviceAssets` で AssetPath を探し、`LevelToolset.AddToSceneFromAsset`（assetPath は文字列、`name` は必須、xform は translation / rotation / scale3D）。旧版の乗り物スポナー（スポーツカーの V1 のアセット）は v44.00 では「Could not load asset」。`AddToSceneFromClass` はプロジェクトのクラスフィルタで隠れたクラスを拒否する。`ListDeviceAssets` はエディタを開いた直後（アセットレジストリの読み込み中）は例外になるので、少し待ってやり直す（説明文） | v44.00 実行 |
| Fortnite の小道具 BP（`*_C`）の配置 | × → Python | v43.x では `AddToSceneFromClass` は「excluded by the project's class filter」、`AddToSceneFromAsset` は BP のアセットを読めなかった。`execute_python` で `EditorActorSubsystem.spawn_actor_from_class(unreal.load_class(None, "<パス>_C"), 位置, 回転)` なら置けた（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)）。v44.00 の `AddToSceneFromClass` の説明文は「そのクラスを出すアセットがあれば AddToSceneFromAsset で置けることがある」 | v43.x の実測 |
| Verse デバイスの @editable | ○ | `ObjectToolset.SetProperties`（values は JSON 文字列）。説明文: 設定はデバイスの `Script` サブオブジェクトにあり、`GetProperties(device, ["Script"])` でそのパスを得て読み書きするか、`SetProperties(device, {"Script": {...}})` でデバイス越しに書く。宣言した範囲は書き込み時に強制される。`Script` が null なら Verse が未ビルド（Script を作らずビルドする）。v44.00 実行: 小文字で始まる名前ではなく、Verse で書いた名前どおり（大文字小文字を区別）に書く。アクタに直接書くと「no such property」。デバイス参照は `{"refPath": <置いたデバイスのアクタ>}` で入った | v44.00 実行 |
| 組み込みデバイスのオプション | ○ | `CreativeDeviceSubsystem.ListClassicDeviceOptions`（v44.00 で nameFilter / categoryFilter が付いた）/ `SetClassicDeviceOption`（AllowedValues の値）/ `GetClassicDeviceOptionValues`。説明文: 生のプロパティ書き込みより、こちらを使う（Details に Invalid と出る値が入ることがある）。v43.x ではテレポーターの `Knob_TeleporterGroup` が書けた | 一覧のみ |
| デバイスのオプション（ObjectToolset で直接） | △ | v43.x では NPC スポナーの `spawnOnEnabled` などは書けたが `spawnCharacterAtGameStart` は書けなかった。組み込みデバイスは上のツールを優先する | v43.x の実測 |
| イベント配線 | ○ | `CreativeDeviceSubsystem.GetBindingOptions`（sourceEvents / targetFunctions を、詳細パネルの表示名で返す。例 スイッチ「On Turned On」、タイマー「Start」）→ `AddEventBinding`（同じ組を 2 回足してもエラーなし・1 つのまま。無い名前は「has no bindable event named …」）→ `ListEventBindings`（**受け側**のデバイスに渡すと出る。送り側に渡すと空）→ `RemoveEventBinding` | v44.00 実行 |
| アクタに Verse タグを付ける | ○ | v44.00: `VerseTagsEditorSubsystem.AddActorTags`（最初の編集できる Verse Tag Markup に足し、無ければ作る、と説明文）/ `GetActorTags` / `FindActorsWithTags`。v43.10 の手順（`ActorToolset.AddComponent` で `/Script/VerseTags.VerseTagMarkupComponent` を付け、`internalTags` を空 → 全リストの順に書く）は v44.00 では要らない可能性がある（[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md) の 6） | 説明文のみ |
| 組み込みデバイスのアセットを選ぶオプション | △ ObjectToolset / Python | v43.x ではシネマティックシーケンスデバイスの Sequence は `SetClassicDeviceOption` の AllowedValues が空で選べず、`ObjectToolset.SetProperties` でアクタの `sequence` に `{"refPath": ...}` を書くと通った。`execute_python` の `actor.set_editor_property("sequence", level_sequence)` でも入った | v43.x の実測 |
| Island Settings の読み書き | ○ | `ListClassicDeviceOptions` / `SetClassicDeviceOption` に `<レベル>:PersistentLevel.IslandSettings_0` を渡す。値はエディタの表示言語のラベル（[04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md) の 4） | v43.x の実測（ツールは CreativeDeviceSubsystem に移動） |
| Audio Player の音に自作の SoundWave を入れる | × → Python | `SetClassicDeviceOption` は既製の音しか受け付けない。`execute_python` で `set_editor_property('Audio', sound_wave)` なら入った（[03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md) の 7） | v43.x の実測 |
| `creative_prop_asset` の @editable | × 人が設定 | どの経路で書いても読み戻せるのに保存されなかった。詳細パネルで人が入れる（[04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md) の 1。[McpEditableTypeMatrix](McpEditableTypeMatrix.md) の 6） | v43.x の実測 |
| 乗り物スポナーの配置 | △ | v43.x では旧版（V1）の配置がアクセスエラーを返した（アクタは置かれる）。V2 を使う | v43.x の実測 |
| アクタのラベル・アウトライナーフォルダ | ○ | `ActorToolset.SetLabel` / `GetLabel`（日本語も可。空白だけは「アクタ名を空にすることはできません」）、`LevelToolset.SetActorFolder`（`A/B` で入れ子、無ければ作る。`""` でルートへ）/ `RenameFolder` / `DeleteFolder` | v44.00 実行（SetLabel・GetLabel・SetActorFolder） |
| 任意クラスのアクタ配置 | △ | v43.x では `AddToSceneFromClass` が禁止クラス（例 `TargetPoint`）でも置けてしまい、Validation で初めて落ちた | v43.x の実測 |
| 外部アクタの保存 | △ | `LevelToolset.SaveActor`。新規外部アクタは「Asset does not exist」になった → エディタ保存 | v43.x の実測 |
| レイキャストで床高さ測定 | ○ | `LevelToolset.TraceWorld`（start / end は UE 座標）。返り値は最初に当たった点までの**距離**（座標ではない）。当たらなければ null。床の高さは start.z − 距離 | v44.00 実行 |

#### アセット
| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| メッシュの当たり判定を消す | ○ | `StaticMeshToolset.RemoveCollisions`（＋ `SetCollisionComplexity`）。同じアセットへ再インポートすると当たり判定が自動で付く。v44.00 の `StaticMeshToolset.ImportFile` には `bImportCollision` が付いた | 一覧のみ（挙動は v43.x の実測） |
| Export Localization（po への書き出し） | × 人が押す | MCP にも Python API にも無かった。Build > Export Localization を人が押す（[03_UI_Presentation/UITextLocalization](../03_UI_Presentation/UITextLocalization.md) の 5） | v43.x の実測 |
| 複製・移動・削除・再読込 | △ | `AssetToolset.Duplicate / Move / Delete / ReloadAsset`。v42 系では `EP_*` prefab の複製・移動が Validation で invalid class export、参照が残るものの削除はモーダルで停止した | v43.x 以前の実測 |
| 未ロードアセットの参照読み取り | △ | 読むと null。`AssetToolset.LoadAsset` してから読む | v43.x の実測 |
| 取り込み（メッシュ・テクスチャ・サウンド・カーブ・DataTable） | ○ | `StaticMeshToolset` / `TextureToolset` / `SoundWaveToolset` / `SkeletalMeshToolset` / `CurveTableToolset` / `DataTableToolset` の `ImportFile`。v44.00 でどれも `bReplaceExisting` / `bSave` が付いた。v43.x では SceneCaptureToolset で撮った PNG が「Import produced no assets」になり、エディタの Python の `unreal.AssetImportTask`（`automated=True`・`replace_existing=True`）で取り込めた。UI 用は取り込み後に `TC_EDITOR_ICON`・`TEXTUREGROUP_UI`・`TMGS_NO_MIPMAPS`。Verse のアセットクラス `T_*` は BuildAll 後に出る | 一覧のみ（挙動は v43.x の実測） |
| アセットの意味検索 | ○ | `SemanticSearchToolset.Search`（`query`・`classFilter`・`pathRegexes` は空配列でも省略不可、`k`）。英語の文で探すと、アセットごとの画像の説明文（caption）とタグが付いて返る（"timer device" でタイマーと時計のデバイスが上位）。最初の 1 回は約 6 秒 | v44.00 実行（Search） |
| マテリアル作成・グラフ編集 | ○ | `MaterialToolset`（CreateMaterial / AddExpression / ConnectExpressions / ConnectToOutput / Recompile / GetStatistics）。ノードのプロパティは `ObjectToolset.SetProperties`。まとめて流すなら `execute_python` の中から `call_tool` で呼ぶ（v43.x では `ProgrammaticToolset.execute_tool_script` で 1 呼び出しにまとめていた）。負荷は `MaterialCostToolset.GetCost` でも読める | 一覧のみ（挙動は v43.x の実測） |
| skeleton の差し替え / スケルタルメッシュ | △ | `SkeletalMeshToolset.ImportFile`（FBX。skeleton を渡せば既存に結合）、ソケット・マテリアル・ボーン情報、`PhysicsAssetToolset` は ○。既存のスケルタルメッシュは FindAssets がクラスフィルタで拒否した。v44.00 のリリースノート: Skeletal Mesh を mesh component にする設定を ON にすると asset 名が `SK_X_asset` になる | v43.x の実測 |

#### UMG（Widget Blueprint）
| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| Verse フィールド追加 | △ | `VerseFieldsToolset.AddVerseField` → `WidgetBlueprintEditorSubsystem.CompileWidgetBlueprint` → `BuildAll` で digest に反映。新規 WBP は開いて Compile / 保存しないと再起動後に消えた | 一覧のみ（挙動は v43.x の実測） |
| ウィジェット追加 | △ | `WidgetBlueprintEditorSubsystem.CreateAndAddWidget`（v43.x の `AddWidget`）。v43.x では `UEFN_TextBlock` など BP 派生は追加できず、Image を置いて `ReplaceWidgetWithTemplate`（`/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`）にした。HorizontalBox は候補に出ず StackBox(Orient_Horizontal)（[McpUmgWidgetWorkflow](McpUmgWidgetWorkflow.md)） | 一覧のみ（挙動は v43.x の実測） |
| SizeBox の WidthOverride / HeightOverride | × → Python | `ObjectToolset.SetProperties` は許可リストで拒否。UEFN Python の `set_width_override()` / `set_height_override()` で設定できた | v43.x の実測 |
| message 型 Verse フィールドの既定値 | × | `AddVerseField` / `EditVerseField` の defaultValue を渡しても空のまま。実行時に Verse から書き込む | v43.x の実測 |
| `description_component` の名前・説明（`message` 型） | × 読めず書けない | v43.00〜v43.12 で同じ。失敗した書き込みでもパッケージが dirty になる（[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md) の 6） | v43.x の実測 |
| プロパティバインド（変換付き含む） | ○ | `MVVMToolset.CreateViewBinding`。`conversionName` はクラス名/関数名だけで指定（フルパスだと変換なしで作られる）。v44.00 で引数の順が変わり、`sourceContext` / `destinationContext` が後ろに回った（名前で渡せば影響なし） | 一覧のみ（挙動は v43.x の実測） |
| 変換関数のピン（反転など）の値 | × | Verse 側に反転済み bool を用意 | v43.x の実測 |
| ボタン → Verse event 配線（引数なし） | △ | `CreateViewEventBinding` に `destinationContext=null`・`destinationPropertyPath=<event名>`。実機での押下確認は無し（[McpUmgWidgetWorkflow](McpUmgWidgetWorkflow.md)） | v43.x の実測 |
| event 引数値（savedPins）の設定 | × | 人が配線した WBP を `AssetToolset.Duplicate` で複製 | v43.x の実測 |
| UMG アニメーションのトラック・キー | ○ | `WidgetAnimationToolset` でアニメとバインドを作り、キーは `SequencerScripting.*`（`MovieSceneBindingExtensions.AddTrack` → `MovieSceneTrackExtensions` でセクション → `MovieSceneSectionExtensions.AddFloatKey` など）で打つ（説明文: Widget アニメにもそのまま効く）。v43.x では `animation_toolset` の `add_track_to_binding` → `add_section` → `add_key_float` で確認 | 一覧のみ |
| WBP の画像取得 | ○ | `SemanticSearchToolset.RenderToolset.RenderAsset` に WBP を渡すと、コンパイル済みのウィジェットが画像（最大 1024px）で返る。コンパイルするまで編集は映らない | v43.x の実測 |
| 実行中の UI の部品を探す | △ | `WidgetFinder.WidgetFinderSubsystem`（StartService → Query / WaitForQuery / Highlight → StopService）。`StartService` 直後は部品 0 件で、数秒待つと Query が当たる。v44.00 で見えたのはエディタ自身の Slate（別プロセスのプレイセッションのゲーム画面は対象外とみられる）。文法は `GetQuerySyntax`。状態は `GetServiceStatus` | v44.00 実行（エディタのみ） |

#### エディタ表示・画像
| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| ビューポート撮影 | ○ | `SceneCaptureToolset.CaptureEditorViewport`（`captureTransform` でカメラを動かさず任意位置から。カメラと表示フラグは戻る、と説明文）、`EditorAppToolset.CaptureEditorImage` | 一覧のみ |
| ビューポート録画 | ○ | `SceneCaptureToolset.RecordViewport`（`options.source` は `EditorViewport` か `GameViewport`。GameViewport は `ListWorlds` の world が要る。`maxResolution` / `frameRate`、`durationSeconds`）。終わると mp4 のパス・解像度・フレーム数・実際のフレームレートを返す。エディタのビューポート 2 秒・10fps 指定で、実際は約 5.5fps だった / `StartViewportRecording` / `StopViewportRecording` | v44.00 実行（RecordViewport・EditorViewport） |
| ビューモード変更 | ○ | `EditorAppToolset.SetViewportViewMode`（`VMI_Unlit` / `VMI_Lit` など。不正な値はエラーに有効な値の一覧が入る）。取得ツールは無いので最後に `VMI_Lit` に戻す | v44.00 実行 |
| アセットエディタを開く | ○ | `EditorAppToolset.OpenEditorForAsset` | 一覧のみ |
| Sequencer の編集 | ○ | v44.00: 作成は `LevelSequenceEditorBlueprintLibrary.CreateLevelSequence`、開くのは `LevelSequenceEditorSubsystem.OpenLevelSequenceAsync`、アクタは `AddActors`、トラック・セクション・キーは `SequencerScripting.*`、Control Rig は `ControlRigSequencerEditorLibrary`。v43.x の `animation_toolset` での実測（開いていないと多くが error、EventTrack・条件・カスタムバインディング・spawnable はクラスフィルタで不可、Control Rig はアセットが無く不可）は v44.00 で確かめ直す（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)） | 一覧のみ |
| PCG グラフの作成・ボリューム配置・生成 | ○ | v44.00 は `PCGEditor.PCGEditorSubsystem` と `PCGToolset.PCGToolset` が並ぶ。`ExecuteGraphInstance` の引数は `executionSource`（v43.x は `pCGVolume`）で、予約して直ちに返る → `WaitForGraphInstance` を await（説明文）。v43.x の実測: 「ポイントを作成」の座標は既定でワールド基準 → `coordinateSpace: LocalComponent`、生成物はボリュームのアウトライナーフォルダに入らない、ボリュームを消すと生成物も消える（[PcgAndSceneGraph](PcgAndSceneGraph.md)） | 一覧のみ |
| PCG で entity を作る | △ | v43.x では「スタティックメッシュエンティティを追加」はプロジェクトに読み込んだメッシュだけ。組み込みメッシュは何も作られない（[PcgAndSceneGraph](PcgAndSceneGraph.md)） | v43.x の実測 |
| PCG の生成物に手で component・@editable を足す | △ | 付けられるが、Regenerate で entity は全部作り直され、手で足したものは消える → 生成物には手を足さない | v43.x の実測 |
| シーンキャプチャ（オフスクリーン撮影） | △ | `SceneCaptureToolset.Capture`。v43.x では Lit / BaseColor / HDR は撮れ、ShaderComplexity は空の画像。エディタ専用の表示や 3D UMG の看板は写らない（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)、[TransparentIconCapture](TransparentIconCapture.md)） | v43.x の実測 |
| PCG のネイティブノードの一覧・指定 | △ | `ListNativeNodes` はエディタの表示言語の名前を返した（日本語エディタで「ウェイト」等）。ノード名はハードコードせず一覧から取る（[PcgAndSceneGraph](PcgAndSceneGraph.md) の 4） | v43.x の実測 |
| ゲームプレイタグの一覧 | △ | `GameplayTagsToolset.ListTags` は `parentTag:""` だと大量（数万件）が返り、ルート付近の名前が崩れた。親を指定して辿る。Verse のタグは `VerseTagsEditorSubsystem.ListTags` | v43.x の実測 |
| MetaSound / カーブアトラス / プレイヤーステート | △ | カーブアトラスは ○。MetaSound は組み込みソースのプリセット作成・既定値設定まで ○、`BuildToAsset` は失敗 | v43.x の実測 |
| GeometryTools（DynamicMesh に形状を足す） | × | 対象の DynamicMeshComponent / DynamicMeshActor がクラスフィルタで作れない | v43.x の実測 |
| PCG のスプライン描画（DrawSpline） | × | タイムアウトし、エディタが描画モードのまま残る → `SetEditorMode EM_Default` | v43.x の実測 |

#### Python
| 操作 | 可否 | 方法・条件 | 確度 |
|---|---|---|---|
| MCP から `unreal` モジュールを使う Python を実行 | ○ | `PythonScriptingTools.execute_python`。引数は `{"script":{"language":"Python","content":…}}`。v44.00 では**最後の式の値が返る**（文字列はそのまま、それ以外は JSON）。`print` は Output Log（LogPython）に行き結果に入らない。`import` は最上位だけ。`time.sleep` / `subprocess.run` / `requests.get` などの同期の待ちは実行前にはじかれる。`await` は最上位で使える。会話ごとに最初に `read_me` を読む決まり（[UefnPythonBasics](UefnPythonBasics.md)） | v44.00 実行 |
| 複数のツール呼び出しを 1 回にまとめる | ○ | v44.00 では `execute_python` の中から `call_tool` で他のツールを呼ぶ（ツールセットの説明文）。v43.x の `ProgrammaticToolset.execute_tool_script` は v44.00 の一覧に無い | 説明文のみ |
| `unreal` API・ツールの説明を調べる | ○ | `get_symbol`（ツールセット・ツール・型・メンバーの説明）/ `search_symbols`（v44.00 で `match` / `kinds` / `accepts` / `returns` で絞れるようになった）。v43.x の `grep_stubs` は無い | 一覧のみ |
| プロジェクトの Python を有効にする | △ | `ValkyriePythonToolset.EnablePythonForMainProject`。説明文: 確認なしで有効になり、起動スクリプトを含むプロジェクトの Python が走る → ユーザーがはっきり求めたときだけ呼ぶ | 説明文のみ |
| Python で Toolset を自作 | × | 経路なし（v42 系）。v43.12 には部品（`unreal.ToolsetDefinition`・`toolset_registry.tool_call`・`@unreal.uclass`）があるが、作れるか・MCP から見えるかは未検証（[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md) の 8） | 未検証 |
| AgentSkillToolset | ○ | `ListSkills` / `GetSkills` / `CreateSkill` / `UpdateSkill`。プロジェクト内のアセットとして作られる。作成・更新はユーザーの許可を得てから。v44.00 では `CanvasToolset` の説明文が、このツールで手順のスキルを読んでから使うよう求めている | 一覧のみ（挙動は v43.x の実測） |

### 「不可」を前提にした設計
- @editable は MCP で書ける型（数値・bool・文字列・enum・構造体・アセット参照・entity / component 参照・具体型デバイス）に寄せ、配列は entity 以外に使わない（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)、[McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)）。
- 書けない値はスクリプトが「エディタ作業リスト」として出し、再実行で充足確認する。

## アンチパターン
- 外部資料（素の UE 向け MCP）や古いメモのツール名をそのまま使う（v44.00 では `VerseToolset` / `DeviceToolset` / `EntityToolset` / `PrefabToolset` / `UMGToolSet` / `ProgrammaticToolset` / `BeaconClientsToolset` は無い）。
- 「ツールが成功を返した」を「設定された」と読み替える。
- 古い「できない」メモを根拠に、新しいツールセットを確かめずに手作業へ回す（逆も同じ）。

## 関連
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
- [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)
