# UE6: Scene Graph — 目次

UE6 開発版（main）の Scene Graph。UEFN とはバージョンが違うので、同じになるとは限らない。違いは [UEFN_Diff](UEFN_Diff.md)。

## はじめに
- [Overview](Overview.md) — UE6 の Scene Graph（EntityFramework プラグイン）の全体像
- [ProjectSetup](ProjectSetup.md) — Scene Graph のコンポーネントを置いて遊べる最小プロジェクト（UE6 ソースビルド）
- [UEFN_Diff](UEFN_Diff.md) — UEFN から見た UE6 の Scene Graph の違いと注意点

## 基本
- [Entity](Entity.md) — entity のライフサイクル・親子関係・シーンイベント（UE6）
- [Component](Component.md) — component の通知の順・キー型・Tick（UE6）
- [BuiltinComponents](BuiltinComponents.md) — 標準コンポーネントでできること・使えないもの（UE6）
- [Prefab](Prefab.md) — Entity Prefab の作り方と Verse から生成できる条件（UE6）
- [ActorBridge](ActorBridge.md) — AActor と Scene Graph の連携（SimulationEntity / LevelEntity / ActorEntity、UE6）

## 実行と当たり判定
- [Execution_Simulation](Execution_Simulation.md) — 1 フレームの実行順・Tick のサブスクライブ・Mass とレプリケーション（UE6）
- [Collision](Collision.md) — Scene Graph の当たり判定: 重なりイベント・オーバーラップとスイープ・形の落とし穴（UE6）
- [Streaming_Registry](Streaming_Registry.md) — entity の検索（Find 系）とストリーミング（UE6）

## エディタ
- [EditorSubsystem_MCP](EditorSubsystem_MCP.md) — Scene Graph を MCP / Python から編集する（SceneGraphEditorSubsystem、UE6）
