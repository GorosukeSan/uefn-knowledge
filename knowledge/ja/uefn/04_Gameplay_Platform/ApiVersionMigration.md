# UEFN バージョン更新時の API 移行

> 要約: UEFNを更新したらビルドエラー（3506・3588・3518・3502など）が出た、前と動きが違う。そんなときに直す場所を版ごとにまとめます。
> 対象: UEFN v44.00 ／ 確かさ: ビルドで確認（v44.00）。挙動の変更は未検証のものを含む

## まず知っておくこと

版が上がると、モジュールパスの変更や非推奨化、指定子の要求の追加、イベントの発火タイミングの修正が入ります。古いプロジェクトを新しいエディタで開いたときや、v43 / v44へ更新するときに読んでください。

厄介なのは、エラーにならずに動きだけが変わるものです。イベントのタイミングや不具合修正は、grepで使っている場所を探す必要があります。

## 版ごとの変更点

### 1. v42.40までの移行（37.50 → 42.40で機械的に適用された差分）

| 変更前 | 変更後 |
|---|---|
| `using { /Fortnite.com/Marketplace }` | `using { /UnrealEngine.com/Marketplace }`（旧パスは警告2009） |
| `using { /UnrealEngine.com/ControlInput }` | `using { /Verse.org/Input }` |
| `xxx_offer := class(entitlement_offer)` | `class<concrete>(entitlement_offer)`（`?concrete_subtype(entitlement_offer)`で`@editable`に渡すため） |

ファイルの改行コードがCRLF → LFに変わることもあります。diffを取るときは、改行の差を無視してください。

### 2. v43.00の変更（ゲームプレイに関係するものだけ。全体の一覧は[01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)）

一番大きいのは、Progression（クエスト）のAPIの再設計です。v42のAPIで書いたコードは、コンパイルエラーになります。

- `progress_quest_objective`は3506（Unknown identifier）、`fort_quest_collection.JoinQuest`は3506（Unknown member）
- `basic_quest`の派生に`Name` / `Description` / `ShortDescription` / `Icon`が無い（3506）
- クエスト生成時に`Collection`の初期化が必要（3600）
- `set Quest.Rewards`は3509

`entitlement_quest_reward`の生成は、そのまま通ります。書き直した後は、`fort_quest_collection{}`と`agent_quest_participant{Agent := Player}`で`Join`する形です。`progress_objective`に到達すると自動で完了し、`quest_reward.OnGrant`も自動で呼ばれます（[EntitlementsAndOffers](EntitlementsAndOffers.md)の5）。

persistent varには上限があり、プロジェクト全体で6個、クラス以外の値のweak_mapは3個までです。超えると3502になります（[SaveDataOperations](SaveDataOperations.md)、[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)）。

Scene Graphカメラでは、`FieldOfViewDegrees`が3506（Unknown member）、`GlobalModifierPosition` / `VisualModifierPosition`が3506（Unknown identifier）になります。`FieldOfView`（ラジアン）と`Pre/Post/PresentationCameraModifiers`はビルドが通ります。旧位置定数との対応や実行時の挙動は、まだ確認していません（[03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)）。公開版の作り方は[03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)を見てください。

agent_groupの`AddMember` / `RemoveMember`は、戻り値が`result(void, …)`になりました。戻り値を受けるだけの書き方はビルドが通るので、直さなくて大丈夫です。

自前の`event`は`Subscribe`できるようになりました。実行時にコールバックが呼ばれ、Cancelした後は呼ばれません（[PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)）。

次の3つは動きが変わる可能性があるもので、UEFNではまだ確認していません。

- `basic_interactable`の`OnStarted`が長押しの開始時に呼ばれます。完了時の処理は`SucceededEvent`へ移してください（[InputAndInteractionDevices](InputAndInteractionDevices.md)）。
- `SprintedEvent`の発火タイミングが修正されました。ダッシュ判定に使っている場合は確認してください。
- `Enable()`でAutoPlayオフのサウンドやパーティクルが再生される不具合が直りました。この動きを前提にしたコードは直します。

componentは、`RemoveFromEntity()`で外してから別のentityに`AddComponents`でき、警告も出ませんでした。外さずに別のentityへ付けると警告（将来はエラー）になる、とリリースノートにあります。付け先ごとに新しく作るのがオススメです（[02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。

新しいゲームプレイAPIも入っています。直す場所ではありませんが、自前の仕組みを置き換えられます。

- ヘルスパイプライン（`health_component`、`damage_event` / `healing_event`、`health_adjustment_modifier`）。プレイヤーのキャラクターentityにも`health_component`があります（[HealthPipeline](HealthPipeline.md)）。
- 野生動物のentity（`boar_template`などを`AddEntities`）。`fort_locomotion_component`はv43.00時点では野生動物にだけ付き、プレイヤーにはありませんでした（[WildlifeEntities](WildlifeEntities.md)。v44.00の`fort_player_character`は3を見てください）。
- `creative_device` / `creative_object`のタグ関数（`AddTag`など）（[DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)の6）。

リフレクトされたアセットを持つモジュールの全体公開や、`tag_view`の非推奨などは、[01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)にまとめています。

### 3. v43.12 → v44.00の変更（ゲームプレイ・UIに関係するもの。言語・名前解決側は[01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)）

#### ビルドが壊れるもの

| 旧 | 新 | 詳細 |
|---|---|---|
| 自分の`UI`モジュール（フォルダ）を参照するファイルで`using { /Verse.org/SceneGraph }`もしている | 3588 Ambiguous identifier。親モジュールから書く（`using { Parent.UI.Sub }`）か完全修飾 | — |
| `/UnrealEngine.com/Temporary/UI`と`/UnrealEngine.com/Temporary/SpatialMath`を同じファイルでusingしてvector2 / vector2iの関数・演算子を使う | 3518。片方のusingを外すか修飾 | [03_UI_Presentation/VerseOnlyUI](../03_UI_Presentation/VerseOnlyUI.md)の8 |
| `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` | 削除。v44.00時点では代わりは無い | [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md) |
| `camera_component.FarClippingPlaneDistance`、`NearClippingPlaneDistance:float` | Farは削除、Nearは`?float` | 同上 |
| `fort_locomotion_component.SprintSpeed` / `SetSprintSpeed` | `fort_sprint_component`へ | [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)の4 |
| `fort_crouch_component.CrouchSpeed` / `SetCrouchSpeed` | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` | 同上 |
| `fort_skydive_component.TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`（とSet） | `FreeFall*` / `Diving*`の2系統。旧名はUnknown member | 同上 |
| `health_component.HealthPools`（`@editable` var） | 削除。`AddHealthPool`などのコードで設定。配置済みentityに保存されていた値は捨てられる | [HealthPipeline](HealthPipeline.md) |
| `health_adjustment_context.Contributors` | `Participants` | 同上 |
| `weighted_loot_pool.Options`、`basic_lootable_component.SourceLootPools` | `AddOption` / `GetOptions` / `RemoveOption`、`AddLootPool` / `GetLootPools` / `RemoveLootPool`。`loot_pool` / `weighted_loot_entry`は`<unique>`に。LootPoolsはv44.00でもexperimental | — |
| Perceptionの`Get{Current}{Sight,Hearing,Touch}Data` | 削除。イベントの`Detector` / `Emitter` / `DetectedEntity`などがhandle型（`entity_handle`、`*_detector_handle`）に。`MakeEntityHandle(entity)`が追加 | [02_SceneGraphDesign](../02_SceneGraphDesign/_Index.md)側 |
| Project Settings > VerseのSkeletal Meshをmesh componentにする設定をONにする | asset名が`SK_X_asset`になり、`SK_X`を渡すコードは3509。一度ONにすると戻せない | [IslandAndProjectSettings](IslandAndProjectSettings.md) |

特に最後の設定は、後から戻せないので注意してください。

#### 動きや扱いが変わるもの

Scene Graphカメラ一式とモディファイア、HealthPipeline、`fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`、`modifier` / `modifier_stack`から`@experimental`が外れて、公開できるようになりました。v43.xでexperimentalを避けて代替していた所は、元に戻せます（[CameraDevicesForPublishing](CameraDevicesForPublishing.md)）。

一方で、Scene Graph Input（`player_input.Subscribe` / `AddMapping`、`input_event`）、Navigation（`FindPath`）、LootPools、NPCへのoutfit（`guard_template`）、`fort_field_of_view_camera_modifier`、野生動物の`*_template`は、v44.00でもexperimentalのままで公開できません。

componentを作ったときと別のentityへ`AddComponents`したり、entity間で移動したりすると、v44.00ではログに`LogEntity: Error`が出ます。今は出るだけですが、将来は禁止するとリリースノートにあります。digestにも「作ったときのentityにだけ足す」とあるので、付け先ごとに新しく作るのが安全です。

そのほかの変更は次の通りです。

- entity / prefabの名前は、Verseの識別子の規則に従います（`Door 01`や`1stDoor`は不可）。新しく作るものから適用されます。
- `SetGlobalTransform`をプレイヤーのキャラクターentityにかけると、視点も回るようになりました（[TeleportAndStasis](TeleportAndStasis.md)の9）。
- インベントリの削除イベントは、削除が終わってから届くようになりました（[ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)）。
- vehicleに付けたentity（`entity_origin`経由を含む）が、消えたりカクついたりしなくなりました。
- `fort_locomotion_component.RunSpeed`は、「スプリントしていないときの速度」から「走っているときの（既定では前進の）速度」という意味に変わりました。
- `/UnrealEngine.com/Temporary/SpatialMath`は非推奨です。`TeleportTo` / `Respawn` / `keyframe_delta.DeltaTransform` / `GetGlobalViewTransform`には`/Verse.org/SpatialMath`版が入りました。
- Conversationsの既定モデルが変わりました（[ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md)）。
- MCPのツールセットが大きく入れ替わりました。`DeviceToolset`は`CreativeDeviceTools.CreativeDeviceSubsystem`に、`PlaceDevice`は`LevelToolset.AddToSceneFromAsset`に、Verseのビルドは`SolarisEditor.VerseSourceEditorSubsystem.BuildAll`になりました（[05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md)側）。

#### 置き換えに使える新しいAPI

- `fort_player_character`（自作のプレイヤーキャラクター。Custom Player Characterは正式版）と移動component（sprint / slide / mantle / hurdle / boosted jump / strafe）（[CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)の4）。
- `movement_modulator_device`のVerse API（`ApplyMovementSpeed` / `ClearMovementSpeed`、`Speed` / `Impulse`）（同上）。
- `/Fortnite.com/UI/Map`の`map_layer`（[03_UI_Presentation/MapVerseApi](../03_UI_Presentation/MapVerseApi.md)）。
- `entity`が`origin`を実装、`(entity).IsInScene[]`、`occupancy_component`、`camera_lens.FocusDistance`。

### 4. 移行の進め方

まず旧パスと旧名をgrepですべて洗い出し、まとめて置き換えてからBuildAllします。警告も0にしておきましょう。非推奨の警告を放置すると、次の版でエラーになります。

動きが変わるものは、そのイベントやAPIを使っている箇所をgrepして、実機で確認します。ビルドが通っただけでは分かりません。

空のモジュールによる名前の衝突（3588）や、両方のモジュールに定義があるoverloadの曖昧さ（3518）は、UEFNのビルドで初めて出ることがあります。最後は必ずUEFNのBuildAllで確認してください。

## 確認したこと
- ビルドで確認（v44.00）: 3588と3518、カメラのdampen系モディファイアの削除、skydiveの旧名、`weighted_loot_pool.Options`の削除。表のそれ以外は、v44.00のdigestで削除や変更を確認したものです。
- リリースノートの内容: HealthPoolsの保存値が捨てられること、Skeletal Meshの設定、名前の規則、視点の回転、削除イベントのタイミング、vehicleの修正。`@experimental`の解除はdigestとリリースノートの両方です。
- ビルドで確認（v43.00）: クエストのエラー、persistent varの上限、Scene Graphカメラのエラー、agent_group。
- 片側だけ確認（v43.00）: クエストの書き直し後の動き、自前の`event`の`Subscribe`、componentの付け替え、v43.00の新しいAPI（実機で確認）。
- 片側だけ確認（v44.00）: MCPのツールセットの入れ替え。
- digest（v44.00）で確認: 置き換えに使える新しいAPI。
- 未検証（v43以降で変わった可能性）: `OnStarted`、`SprintedEvent`、`Enable()`の修正、Scene Graphカメラの旧位置定数との対応と実行時の挙動。

## 関連
- [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)
- [HealthPipeline](HealthPipeline.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
