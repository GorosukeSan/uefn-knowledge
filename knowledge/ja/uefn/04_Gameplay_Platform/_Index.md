# 04 ゲームプレイとプラットフォーム — 目次

プレイヤーの出入り、ヘルス・撃破、アイテム、デバイス、NPC、セーブ、島内取引、公開と版の移行。版を上げたときは [ApiVersionMigration](ApiVersionMigration.md) から。

## プレイヤーとラウンド
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md) — プレイヤー参加とラウンド境界のライフサイクル
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md) — プレイヤー退出・途中退出の後始末
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md) — プレイヤーの状態タグとエリア所属の管理
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md) — チームを「場所・隔離単位」として使う
- [PlayerStandardInfo](PlayerStandardInfo.md) — プレイヤーに最初から付いているentityとcomponent
- [TeleportAndStasis](TeleportAndStasis.md) — プレイヤーのテレポート・向き変更・スタシス
- [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md) — 撃破・リスポーン・観戦と終了判定

## ヘルス・移動・入力
- [HealthPipeline](HealthPipeline.md) — ヘルスパイプライン（health_component・damage_event・modifier）
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md) — キャラの飛行・ジャンプ制限・滑らかな移動の回避策
- [InputAndInteractionDevices](InputAndInteractionDevices.md) — 入力・インタラクトのデバイスと component

## アイテム・小道具・物理
- [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md) — アイテム付与・インベントリ・クラス設定・装備 VFX
- [InventorySlots](InventorySlots.md) — 武器ホットバーの枠を増やしたい
- [HandPosition](HandPosition.md) — プレイヤーの手の位置をVerseで取りたい
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md) — 自作アイテムの保持・預かり・ドロップ制御
- [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md) — creative_prop のアセット・SpawnProp・見た目の付け替え
- [PhysicsPropControl](PhysicsPropControl.md) — 物理 creative_prop を Verse で動かす（操縦・瞬間移動・接地と衝突の判定）

## デバイス
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md) — Verse からクリエイティブデバイスを参照する方法と配置の管理
- [DeviceReplacement](DeviceReplacement.md) — 仕掛けをScene GraphとVerseで置き換える
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) — クラシックデバイス・クラスデザイナーの設定（値と _Override、書き込みの副作用）
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md) — シーケンス・オーディオ・プレイヤー参照デバイスの再生対象
- [AccoladesDevice](AccoladesDevice.md) — アコレード（XP）デバイスの設計
- [ClassicDeviceBehaviorNotes](ClassicDeviceBehaviorNotes.md) — 従来デバイスの動きのメモ（デバイス別）
- [DeviceEventBindingPatterns](DeviceEventBindingPatterns.md) — デバイス同士のイベントバインディングと発信者（agent）の受け渡し
- [ChatChannels](ChatChannels.md) — テキストチャット・ボイスチャットのチャンネルを Verse から作る
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md) — カメラの公開可否（Scene Graph カメラとカメラデバイスの選び方）

## NPC・野生動物
- [NpcSpawnerDevices](NpcSpawnerDevices.md) — NPC スポナーと NPC の制御
- [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md) — AI の NPC と会話（Conversations / persona_component）
- [WildlifeEntities](WildlifeEntities.md) — 野生動物を Verse から出す（wildlife_template）

## セーブ・取引
- [SaveDataOperations](SaveDataOperations.md) — セーブデータの運用設計（いつ読む・書く・復元する）
- [EntitlementsAndOffers](EntitlementsAndOffers.md) — 島内取引（entitlement / entitlement_offer）
- [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md) — 島内取引のガイドライン照合とローカライズの公開条件

## 島・ワールド・ファイル
- [IslandAndProjectSettings](IslandAndProjectSettings.md) — 島設定・プロジェクト設定・@editable の実値
- [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md) — World Partition・データレイヤー・空間ロード（チェックイン検証と「見えない・残る」問題）
- [VerseFileNamingAndAssetModules](VerseFileNamingAndAssetModules.md) — .verse ファイル名の一意性とアセットモジュールの公開
- [SessionValidationErrors](SessionValidationErrors.md) — セッション開始・保存時の検証エラーとアセット破損

## 検証・公開・版の移行
- [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md) — 実機検証とログの取り方
- [DebugFeaturesAndPublishSafety](DebugFeaturesAndPublishSafety.md) — デバッグ機能の出し分けと公開前の安全策
- [ShowcaseBuildFromExistingIsland](ShowcaseBuildFromExistingIsland.md) — 既存の島から別版を作る
- [ProceduralBuildingVoxelTemplate](ProceduralBuildingVoxelTemplate.md) — Verse だけで作る建築システム（Procedural Building テンプレートの設計）
- [FeatureExamplesAndTemplates](FeatureExamplesAndTemplates.md) — テンプレート島・Feature Examples の使い分けと、点滅の規則
- [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md) — 公開の流れ・Discover の評価・収益の仕組み（Creator Portal）
- [PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md) — 公開時のメタデータ・サムネイル・動画の規格
- [CreatorPortalAnalyticsAndCommunities](CreatorPortalAnalyticsAndCommunities.md) — Creator Portal の分析画面とコミュニティの投稿
- [BrandIslands](BrandIslands.md) — ブランド島（ブランドのアセットで作る島）の始め方・切り替え・公開
- [SponsoredRowCampaigns](SponsoredRowCampaigns.md) — スポンサー枠（Sponsored Row）のキャンペーン運用
- [ApiVersionMigration](ApiVersionMigration.md) — UEFN バージョン更新時の API 移行
