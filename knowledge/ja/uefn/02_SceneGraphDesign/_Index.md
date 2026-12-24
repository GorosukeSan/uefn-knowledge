# 02 Scene Graph の設計 — 目次

entity / component の組み立て方、イベントの流れ、ライフサイクル、実行時の生成、設定の持たせ方。全体の比較は [ArchitectureComparison](ArchitectureComparison.md) から。

## 全体
- [ArchitectureComparison](ArchitectureComparison.md) — Scene Graph プロジェクトのアーキテクチャ比較と共通設計原則

## 構造・規約
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md) — 抽象基底 component ＋ Kit（派生）パターン
- [SystemKitFolderConvention](SystemKitFolderConvention.md) — System / Kit のフォルダ・モジュール規約
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) — 同じ基底の component を 1 つの entity に複数付けるとき（実行時は付く・エディタでは付かない。設計は Action ごとに entity を分ける）
- [LogicVisualSeparation](LogicVisualSeparation.md) — ロジックと見た目の分離（状態変化イベント → 見た目 component）
- [ChildEntitiesAsData](ChildEntitiesAsData.md) — 子 entity を設定データとして使う（配列 @editable の代わり）
- [SingleSourceOfTruth](SingleSourceOfTruth.md) — 入口・判定・設定値を 1 か所にする（二重化の問題）
- [ComponentRetirementAndRemoval](ComponentRetirementAndRemoval.md) — component の廃止・撤去・未使用判定（クラスを残す、外す順序、棚卸し）

## 通知・イベント
- [SceneEventRouting](SceneEventRouting.md) — scene_event のルーティング（SendUp / SendDown / 直接呼び出しの使い分け）
- [SceneEventConsumption](SceneEventConsumption.md) — scene_event の消費（OnReceive の戻り値）規約
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md) — 起点 component ＋ 子孫 Action / 公開イベントによるプラグイン型拡張
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md) — タグと interface キャストによる疎結合な発見
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md) — 通知の順序と「受け付けたら完了する」約束（合図・待ち・確定判定）

## ライフサイクル・サブスクライブ
- [ComponentLifecycle](ComponentLifecycle.md) — component のライフサイクル（OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation）
- [CallOrder](CallOrder.md) — componentとインベントリはどの順で呼ばれるか
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md) — サブスクライブと cancelable の管理（寿命ごとに分ける）
- [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md) — ライフサイクルの層分けと「必ず通る 1 本の終端」
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md) — 初期化で取ってよいもの・再構築で古くなる参照・定期見張り
- [SharedResourceRefCountOwner](SharedResourceRefCountOwner.md) — 共有デバイス・共有設定の「持ち主」を 1 つ作る（人ごとの参照カウント）
- [ConcurrencyGuards](ConcurrencyGuards.md) — 非同期処理の防御パターン（世代番号・冪等な入口・集約点・race / defer）

## 進行制御
- [GameLoopStepPattern](GameLoopStepPattern.md) — ゲームループの Step 方式（直下の子 entity で段階を組む）
- [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md) — 実時刻スケジュールの設計（1 本の時計・純粋な評価・変化時だけ書く）
- [GameSequenceNodeTree](GameSequenceNodeTree.md) — entity の木で作るステートマシン（sequence → node → transition → condition）と起動合図

## Manager・プレイヤー・実行時生成
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md) — Manager / Registry の探し方と依存の表明
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md) — プレイヤーごとの entity / オブジェクト生成パターン
- [StandardEntities](StandardEntities.md) — 最初から用意されているentityを使う
- [PlayerEntity](PlayerEntity.md) — 人に物をくっつける
- [PlayerStateTags](PlayerStateTags.md) — プレイヤー状態タグ（文字列状態 ID ＋ 参照カウント）
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md) — 実行時の entity 生成・プレハブ・追従・後片付け
- [VolumeZoneDesign](VolumeZoneDesign.md) — 範囲検知（Volume / ゾーン）の設計

## 設定
- [EditableDesign](EditableDesign.md) — @editable の設計（型・キー・デバイス参照・MCP 編集性）
- [DataDrivenSettings](DataDrivenSettings.md) — データ駆動の設定（設定 entity / JSON 文字列 / 節目テーブル）

## API の制約・個別の領域
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md) — Scene Graph 標準 component / API の制約と回避（設計に効くもの）
- [SceneGraphItemPatterns](SceneGraphItemPatterns.md) — Scene Graph アイテムの設計パターン（持ち手・装備中処理・消費・ドロップ）
- [AbilityEffects](AbilityEffects.md) — 能力（ability）の組み立て: 発動・効果・取り消しを分ける
- [InteractableComponentFixes](InteractableComponentFixes.md) — interactable_component の修正点と注意（v44.00）
- [PerceptionApi](PerceptionApi.md) — Perception API（Scene Graph の視覚・聴覚・触覚。v44.00 では experimental）
- [CustomNpcPerception](CustomNpcPerception.md) — npc_behavior を使わない NPC の目・耳・足・頭脳
- [CoordinatesAndBpConversion](CoordinatesAndBpConversion.md) — 座標系の対応と BP Actor → entity 変換
- [SceneGraphInputSubscription](SceneGraphInputSubscription.md) — Scene Graph Input（entity が入力を scene_event で受ける。v44.00 では experimental）
- [NavigationFindPath](NavigationFindPath.md) — Scene Graph Navigation の経路探索（FindPath。v44.00 では experimental）
- [MeshCollision](MeshCollision.md) — 見えない壁を作る（人が止まるかはQueryableで決まる）
- [Raycast](Raycast.md) — 線を飛ばして、視線の先や弾の当たる所を調べる（効く設定と、相手の絞り方）
- [MeshPartHandle](MeshPartHandle.md) — 当たった相手が誰かをhandleから調べる
- [AbilityParticles](AbilityParticles.md) — Niagaraの素材をVerseだけで手や頭に付ける
