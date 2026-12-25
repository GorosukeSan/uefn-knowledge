# 02 Scene Graph の設計 — 目次

entity / component の組み立て方、イベントの流れ、ライフサイクル、実行時の生成、設定の持たせ方。全体の比較は [Scene Graphプロジェクトのアーキテクチャ比較と共通設計原則](ArchitectureComparison.md) から。

## 全体
- [Scene Graphプロジェクトのアーキテクチャ比較と共通設計原則](ArchitectureComparison.md)

## 構造・規約
- [抽象クラスのcomponent ＋ Kit（派生）パターン](AbstractBaseAndKitPattern.md)
- [System / Kitのフォルダ・モジュール規約](SystemKitFolderConvention.md)
- [同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)（実行時は付く・エディタでは付かない。設計は Action ごとに entity を分ける）
- [ロジックと見た目の分離](LogicVisualSeparation.md)（状態変化イベント → 見た目 component）
- [子entityを設定データとして使う](ChildEntitiesAsData.md)（配列 @editable の代わり）
- [入口・判定・設定値を1か所にする](SingleSourceOfTruth.md)（二重化の問題）
- [componentの廃止・撤去・未使用判定](ComponentRetirementAndRemoval.md)（クラスを残す、外す順序、未使用の洗い出し）

## 通知・イベント
- [scene_eventのルーティング](SceneEventRouting.md)（SendUp / SendDown / 直接呼び出しの使い分け）
- [scene_eventの消費（OnReceiveの戻り値）規約](SceneEventConsumption.md)
- [起点component ＋ 子孫Action / 公開イベントによるプラグイン型拡張](EventHubAndActionPlugins.md)
- [タグとinterfaceキャストで相手を探す](TagAndInterfaceDiscovery.md)
- [通知の順序と「受け付けたら完了する」決まり](EventOrderingAndCompletionContract.md)（合図・待ち・確定判定）

## ライフサイクル・サブスクライブ
- [componentのライフサイクル](ComponentLifecycle.md)（OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation）
- [componentとインベントリはどの順で呼ばれるか](CallOrder.md)
- [サブスクライブとcancelableの管理](SubscriptionAndCancelables.md)（寿命ごとに分ける）
- [ライフサイクルの層分けと「必ず通る1つの終了処理」](LifecycleLayersAndSingleTermination.md)
- [初期化で取ってよいもの・再構築で古くなる参照・定期的な確認](InitializationAndSelfHealing.md)
- [共有デバイス・共有設定の「持ち主」を1つ作る](SharedResourceRefCountOwner.md)（人ごとの参照カウント）
- [非同期処理の防御パターン](ConcurrencyGuards.md)（世代番号・何度呼んでもよい入口・1か所への集約・race / defer）

## 進行制御
- [ゲームループのStep方式](GameLoopStepPattern.md)（直下の子 entity で段階を組む）
- [実時刻スケジュールの設計](RealTimeClockAndSchedule.md)（時計は 1 つ・値は現在時刻から計算・変化時だけ書く）
- [entityのツリーで作るステートマシン](GameSequenceNodeTree.md)（sequence → node → transition → condition）と起動合図

## Manager・プレイヤー・実行時生成
- [Manager / Registryの探し方と依存の示し方](ManagerAndRegistryLookup.md)
- [プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md)
- [最初から用意されているentityを使う](StandardEntities.md)
- [人に物をくっつける](PlayerEntity.md)
- [プレイヤー状態タグ](PlayerStateTags.md)（文字列状態 ID ＋ 参照カウント）
- [実行時のentity生成・プレハブ・追従・後片付け](RuntimeEntityConstruction.md)
- [範囲検知（Volume / ゾーン）の設計](VolumeZoneDesign.md)

## 設定
- [@editableの設計](EditableDesign.md)（型・キー・デバイス参照・MCP での編集しやすさ）
- [データ駆動の設定](DataDrivenSettings.md)（設定 entity / JSON 文字列 / 節目テーブル）

## API の制約・個別の領域
- [Scene Graph標準component / APIの制約と回避](SceneGraphApiConstraints.md)（設計に影響するもの）
- [Scene Graphアイテムの設計パターン](SceneGraphItemPatterns.md)（持ち主・装備中の処理・消費・ドロップ）
- [能力（ability）の組み立て:発動・効果・取り消しを分ける](AbilityEffects.md)
- [interactable_componentの修正点と注意](InteractableComponentFixes.md)（v44.00）
- [Perception API](PerceptionApi.md)（Scene Graph の視覚・聴覚・触覚。v44.00 では experimental）
- [npc_behaviorを使わないNPCの目・耳・足・頭脳](CustomNpcPerception.md)
- [座標系の対応とBP Actor → entity変換](CoordinatesAndBpConversion.md)
- [Scene Graph Input](SceneGraphInputSubscription.md)（entity が入力を scene_event で受ける。v44.00 では experimental）
- [Scene Graph Navigationの経路探索](NavigationFindPath.md)（FindPath。v44.00 では experimental）
- [見えない壁を作る](MeshCollision.md)（人が止まるかはQueryableで決まる）
- [レイキャストを飛ばす](Raycast.md) — 線を飛ばして、視線の先や弾の当たる所を調べる（効く設定と、相手の絞り方）
- [当たった相手が誰かをhandleから調べる](MeshPartHandle.md)
- [Niagaraの素材をVerseだけで手や頭に付ける](AbilityParticles.md)
