# 04 ゲームプレイとプラットフォーム — 目次

プレイヤーの出入り、ヘルス・撃破、アイテム、デバイス、NPC、セーブ、島内取引、公開とバージョンの移行。バージョンを上げたときは [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md) から。

## プレイヤーとラウンド
- [プレイヤーの参加と、ラウンドの開始・終了の処理](PlayerJoinAndRoundLifecycle.md)
- [プレイヤー退出・途中退出の後始末](PlayerLeaveCleanup.md)
- [プレイヤーの状態タグとエリア所属の管理](PlayerStateAndZoneMembership.md)
- [チームで、場所ごとに対象のプレイヤーを分ける](TeamsAsIsolationZones.md)
- [プレイヤーに最初から付いているentityとcomponent](PlayerStandardInfo.md)
- [プレイヤーのテレポート・向き変更・スタシス](TeleportAndStasis.md)
- [撃破・リスポーン・観戦と終了判定](EliminationRespawnAndEndCondition.md)

## ヘルス・移動・入力
- [ヘルスパイプライン](HealthPipeline.md)（health_component・damage_event・modifier）
- [キャラの飛行・ジャンプ制限・滑らかな移動の回避策](CharacterMovementWorkarounds.md)
- [入力・インタラクトのデバイスとcomponent](InputAndInteractionDevices.md)

## アイテム・小道具・物理
- [アイテム付与・インベントリ・クラス設定・装備VFX](ItemsInventoryAndClassSetup.md)
- [武器ホットバーの枠を増やしたい](InventorySlots.md)
- [プレイヤーの手の位置をVerseで取りたい](HandPosition.md)
- [自作アイテムの保持・預かり・ドロップ制御](CustomItemRetentionAndDrop.md)
- [creative_propのアセット・SpawnProp・見た目の付け替え](CreativePropAssetsAndSpawn.md)
- [物理creative_propをVerseで動かす](PhysicsPropControl.md)（操縦・瞬間移動・接地と衝突の判定）

## デバイス
- [Verseからクリエイティブデバイスを参照する方法と配置の管理](DeviceReferenceAndLookup.md)
- [仕掛けをScene GraphとVerseで置き換える](DeviceReplacement.md)
- [クラシックデバイス・クラスデザイナーの設定](ClassicDeviceSettingsAndOverride.md)（値と _Override、書き込みの副作用）
- [シーケンス・オーディオ・プレイヤー参照デバイスの再生対象](SequenceAndAudioDevices.md)
- [アコレード（XP）デバイスの設計](AccoladesDevice.md)
- [クラシックデバイスの動きのメモ](ClassicDeviceBehaviorNotes.md)（デバイス別）
- [デバイス同士のイベントバインディングと発信者（agent）の受け渡し](DeviceEventBindingPatterns.md)
- [テキストチャット・ボイスチャットのチャンネルをVerseから作る](ChatChannels.md)
- [カメラの公開可否](CameraDevicesForPublishing.md)（Scene Graph カメラとカメラデバイスの選び方）

## NPC・野生動物
- [NPCスポナーとNPCの制御](NpcSpawnerDevices.md)
- [AIのNPCと会話](ConversationsAndPersonaNpc.md)（Conversations / persona_component）
- [野生動物をVerseから出す](WildlifeEntities.md)（wildlife_template）

## セーブ・取引
- [セーブデータの運用設計](SaveDataOperations.md)（いつ読む・書く・復元する）
- [島内取引](EntitlementsAndOffers.md)（entitlement / entitlement_offer）
- [島内取引のガイドライン照合とローカライズの公開条件](MonetizationGuidelineChecks.md)

## 島・ワールド・ファイル
- [島設定・プロジェクト設定・@editableの実際の値](IslandAndProjectSettings.md)
- [World Partition・データレイヤー・空間ロード](WorldPartitionAndDataLayers.md)（チェックイン検証と「見えない・残る」問題）
- [.verseファイル名の一意性とアセットモジュールの公開](VerseFileNamingAndAssetModules.md)
- [セッション開始・保存時の検証エラーとアセット破損](SessionValidationErrors.md)

## 検証・公開・バージョンの移行
- [実機検証とログの取り方](PlaytestVerificationAndLogging.md)
- [デバッグ機能の出し分けと公開前の安全策](DebugFeaturesAndPublishSafety.md)
- [Verseだけで作る建築システム](ProceduralBuildingVoxelTemplate.md)（Procedural Building テンプレートの設計）
- [テンプレート島・Feature Examplesの使い分けと、点滅の規則](FeatureExamplesAndTemplates.md)
- [公開の流れ・Discoverの評価・収益の仕組み](PublishDiscoverAndPayouts.md)（Creator Portal）
- [公開時のメタデータ・サムネイル・動画の規格](PublishingMetadataAndThumbnails.md)
- [Creator Portalの分析画面とコミュニティの投稿](CreatorPortalAnalyticsAndCommunities.md)
- [ブランド島（ブランドのアセットで作る島）の始め方・切り替え・公開](BrandIslands.md)
- [スポンサー枠（Sponsored Row）のキャンペーン運用](SponsoredRowCampaigns.md)
- [UEFNバージョン更新時のAPI移行](ApiVersionMigration.md)
