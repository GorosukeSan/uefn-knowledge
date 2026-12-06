# UEFN バージョン更新時の API 移行

> 要約: 古いプロジェクトを新しいエディタで開いたとき、または v43 / v44 へ更新するときに直す箇所の一覧。更新直後にビルドエラー（3506・3588・3518・3502 など）・警告・挙動差が出たら読む。
> 対象: UEFN v44.00 ／ 確かさ: ビルドで確認（v44.00）。挙動の変更は未検証のものを含む

## 問題 / 背景
- モジュールパスの変更・非推奨化、指定子の要求追加、イベントの発火タイミング修正が版ごとに入る。
- エラーにならずに挙動だけ変わるもの（イベントのタイミング、不具合修正）は grep で探す必要がある。

## 解決策

### 1. v42.40 までの移行（37.50 → 42.40 で機械的に適用された差分）
| 変更前 | 変更後 |
|---|---|
| `using { /Fortnite.com/Marketplace }` | `using { /UnrealEngine.com/Marketplace }`（旧パスは警告 2009） |
| `using { /UnrealEngine.com/ControlInput }` | `using { /Verse.org/Input }` |
| `xxx_offer := class(entitlement_offer)` | `class<concrete>(entitlement_offer)`（`?concrete_subtype(entitlement_offer)` で `@editable` に渡すため） |
- ファイルの改行コードが CRLF → LF に変わることがある。diff は改行差を無視して取る。

### 2. v43.00 の変更（ゲームプレイに関係するものだけ。全体の一覧は [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)）
- **Progression（クエスト）**: API が再設計され、v42 の API で書いたコードはコンパイルエラーになる（ビルドで確認（v43.00））。`progress_quest_objective` が 3506（Unknown identifier）、`fort_quest_collection.JoinQuest` が 3506（Unknown member）、`basic_quest` の派生に `Name` / `Description` / `ShortDescription` / `Icon` が無い（3506）、クエスト生成時に `Collection` の初期化が要る（3600）、`set Quest.Rewards` が 3509。`entitlement_quest_reward` の生成は通る。書き直し後の形（`fort_quest_collection{}` + `agent_quest_participant{Agent := Player}` で `Join`、`progress_objective` の到達で自動完了、`quest_reward.OnGrant` の自動呼び出し）は実機で動いた（片側だけ確認（v43.00））→ [EntitlementsAndOffers](EntitlementsAndOffers.md) の 5。
- **persistent var の上限**: プロジェクト全体で 6 個、クラス以外の値の weak_map は 3 個まで（3502。ビルドで確認（v43.00））→ [SaveDataOperations](SaveDataOperations.md)、[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)。
- **Scene Graph カメラ**: `FieldOfViewDegrees` は 3506 Unknown member、`GlobalModifierPosition` / `VisualModifierPosition` は 3506 Unknown identifier、`FieldOfView`（ラジアン）と `Pre/Post/PresentationCameraModifiers` はビルドが通る（ビルドで確認（v43.00））。旧位置定数との対応・実行時の挙動は未検証（v43 以降で変わった可能性）→ [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)、公開版の作り方は [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)。
- **agent_group**: `AddMember` / `RemoveMember` の戻り値が `result(void, …)` になったが、戻り値を受けるだけの既存の書き方もビルドが通る（ビルドで確認（v43.00））。直さなくてよい。
- **自前の `event`**: `Subscribe` できるようになった。実行時にコールバックが呼ばれ、Cancel 後は呼ばれない（片側だけ確認（v43.00））→ [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)。
- 未検証（v43 以降で変わった可能性）: `basic_interactable` の `OnStarted` が長押しの開始時に呼ばれる。完了時の処理は `SucceededEvent` へ移す → [InputAndInteractionDevices](InputAndInteractionDevices.md)。
- 未検証（v43 以降で変わった可能性）: `SprintedEvent` の発火タイミング修正。ダッシュ判定に使っていれば確認する。
- 未検証（v43 以降で変わった可能性）: `Enable()` で AutoPlay オフのサウンド/パーティクルが再生されてしまう不具合が修正された。この挙動を前提にしたコードがあれば直す。
- **component の付け替え**: `RemoveFromEntity()` で外した component は別の entity に `AddComponents` できた（警告なし。片側だけ確認（v43.00））。外さずに別 entity へ付けると警告（将来エラー）になるとリリースノートにある。推奨は付け先ごとに新しく作ること → [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)。
- **v43.00 で新しく入ったゲームプレイの API**（実機で確認。片側だけ確認（v43.00））: 移行で直す箇所ではないが、自前の仕組みを置き換えられる。
  - ヘルスパイプライン（`health_component`、`damage_event` / `healing_event`、`health_adjustment_modifier`）→ [HealthPipeline](HealthPipeline.md)。プレイヤーのキャラクター entity にも `health_component` がある。
  - 野生動物の entity（`boar_template` などを `AddEntities`）→ [WildlifeEntities](WildlifeEntities.md)。`fort_locomotion_component` は v43.00 時点では野生動物にだけ付き、プレイヤーには無かった（v44.00 の `fort_player_character` は 3 を見る）。
  - `creative_device` / `creative_object` のタグ関数（`AddTag` など）→ [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md) の 6。
- リフレクトされたアセットを持つモジュールのプロジェクト全体への公開、`tag_view` の非推奨などの言語・名前解決側の変更は [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md) を見る。

### 3. v43.12 → v44.00 の変更（ゲームプレイ・UI に関係するもの。言語・名前解決側は [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)）
**ビルドが壊れるもの（「ビルドで確認（v44.00）」は明記。ほかは v44.00 の digest で削除・変更を確認）**
| 旧 | 新 | 詳細 |
|---|---|---|
| 自分の `UI` モジュール（フォルダ）を参照するファイルで `using { /Verse.org/SceneGraph }` もしている | 3588 Ambiguous identifier（ビルドで確認（v44.00））。親モジュールから書く（`using { Parent.UI.Sub }`）か完全修飾 | — |
| `/UnrealEngine.com/Temporary/UI` と `/UnrealEngine.com/Temporary/SpatialMath` を同じファイルで using して vector2 / vector2i の関数・演算子を使う | 3518（ビルドで確認（v44.00））。片方の using を外すか修飾する | [03_UI_Presentation/VerseOnlyUI](../03_UI_Presentation/VerseOnlyUI.md) の 8 |
| `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` | 削除（ビルドで確認（v44.00））。v44.00 時点では代わりは無い | [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md) |
| `camera_component.FarClippingPlaneDistance`、`NearClippingPlaneDistance:float` | Far は削除、Near は `?float` | 同上 |
| `fort_locomotion_component.SprintSpeed` / `SetSprintSpeed` | `fort_sprint_component` へ | [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md) の 4 |
| `fort_crouch_component.CrouchSpeed` / `SetCrouchSpeed` | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` | 同上 |
| `fort_skydive_component.TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction`（と Set） | `FreeFall*` / `Diving*` の 2 系統（ビルドで確認（v44.00）: 旧名は Unknown member） | 同上 |
| `health_component.HealthPools`（`@editable` var） | 削除。`AddHealthPool` などのコードで設定。配置済み entity に保存されていた値は捨てられる（リリースノート） | [HealthPipeline](HealthPipeline.md) |
| `health_adjustment_context.Contributors` | `Participants` | 同上 |
| `weighted_loot_pool.Options`（ビルドで確認（v44.00）で削除）、`basic_lootable_component.SourceLootPools` | `AddOption` / `GetOptions` / `RemoveOption`、`AddLootPool` / `GetLootPools` / `RemoveLootPool`。`loot_pool` / `weighted_loot_entry` は `<unique>` に。LootPools は v44.00 でも experimental | — |
| Perception の `Get{Current}{Sight,Hearing,Touch}Data` | 削除。イベントの `Detector` / `Emitter` / `DetectedEntity` などが handle 型（`entity_handle`、`*_detector_handle`）に。`MakeEntityHandle(entity)` が追加 | [02_SceneGraphDesign](../02_SceneGraphDesign/_Index.md) 側 |
| Skeletal Mesh を mesh component にする設定（Project Settings > Verse）を ON にする | asset 名が `SK_X_asset` になり、`SK_X` を渡すコードは 3509（リリースノート）。一度 ON にすると戻せない | [IslandAndProjectSettings](IslandAndProjectSettings.md) |

**挙動・扱いが変わるもの**
- `@experimental` が外れた（公開できる。v44.00 の digest・リリースノート）: Scene Graph カメラ一式とモディファイア、HealthPipeline、`fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`、`modifier` / `modifier_stack`。v43.x で experimental を避けるために退避・代替していた所は戻せる（[CameraDevicesForPublishing](CameraDevicesForPublishing.md)）。
- v44.00 でもまだ experimental（公開できない）: Scene Graph Input（`player_input.Subscribe` / `AddMapping`、`input_event`）、Navigation（`FindPath`）、LootPools、NPC への outfit（`guard_template`）、`fort_field_of_view_camera_modifier`、野生動物の `*_template`。
- **component の付け替え**: 作ったときの entity 以外への `AddComponents` や entity 間の移動は、v44.00 ではログに `LogEntity: Error` が出るだけで、将来は禁止するとリリースノートにある（digest の `AddComponents` の説明にも「作ったときの entity にだけ足す」とある）。v43.00 では `RemoveFromEntity()` で外してから別の entity に付けても警告が出なかった（2 を参照）。付け先ごとに新しく作るのが安全。
- entity / prefab の名前は Verse の識別子の規則に従う（`Door 01` や `1stDoor` は不可）。新しく作るものから適用（リリースノート）。
- `SetGlobalTransform` をプレイヤーのキャラクターの entity にかけると、視点も回るようになった（リリースノートの不具合修正）→ [TeleportAndStasis](TeleportAndStasis.md) の 9。
- インベントリの削除イベントは、削除が終わってから届くようになった（リリースノートの不具合修正）→ [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)。
- vehicle に付けた entity（`entity_origin` 経由を含む）が消えたりカクついたりしなくなった（リリースノートの不具合修正）。
- `fort_locomotion_component.RunSpeed` の意味が「スプリントしていないときの速度」から「走っているときの（既定では前進の）速度」に変わった（digest の説明）。
- `/UnrealEngine.com/Temporary/SpatialMath` は非推奨。`TeleportTo` / `Respawn` / `keyframe_delta.DeltaTransform` / `GetGlobalViewTransform` に `/Verse.org/SpatialMath` 版が入った。
- Conversations の既定モデルが変わった → [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md)。
- MCP のツールセットが大きく入れ替わった（`DeviceToolset` → `CreativeDeviceTools.CreativeDeviceSubsystem`、`PlaceDevice` → `LevelToolset.AddToSceneFromAsset`、Verse のビルドは `SolarisEditor.VerseSourceEditorSubsystem.BuildAll` など。片側だけ確認（v44.00））→ [05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md) 側。

**新しく入った API（置き換えに使えるもの。v44.00 の digest）**
- `fort_player_character`（自作のプレイヤーキャラクター。Custom Player Character は正式版）と移動 component（sprint / slide / mantle / hurdle / boosted jump / strafe）→ [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md) の 4。
- `movement_modulator_device` の Verse API（`ApplyMovementSpeed` / `ClearMovementSpeed`、`Speed` / `Impulse`）→ 同上。
- `/Fortnite.com/UI/Map`（`map_layer`）→ [03_UI_Presentation/MapVerseApi](../03_UI_Presentation/MapVerseApi.md)。
- `entity` が `origin` を実装、`(entity).IsInScene[]`、`occupancy_component`、`camera_lens.FocusDistance`。

### 4. 移行の進め方
- 旧パス・旧名を grep で全件洗い出し、まとめて置換してから BuildAll。警告も 0 にする。
- 挙動変更系は「そのイベント・API を使っている箇所」を grep し、実機で確認する。
- 空のモジュールによる名前の衝突（v44.00 の 3588）や、両方のモジュールに定義がある overload の曖昧さ（v44.00 の 3518）は UEFN のビルドで初めて出ることがある。最終確認は UEFN の BuildAll で行う。

## アンチパターン
- 非推奨警告を放置する（次の版でエラーになる）。
- ビルドが通ったことで挙動変更の確認を省く。

## 関連
- [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)
- [HealthPipeline](HealthPipeline.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
