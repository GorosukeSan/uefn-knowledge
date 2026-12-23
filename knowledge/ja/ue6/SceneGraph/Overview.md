# UE6 の Scene Graph（EntityFramework プラグイン）の全体像

> 要約: UE6でScene Graphを触り始めたいけれど、どこから読めばいいか分からない人向けです。有効化の条件、モジュールの分かれ方、ページを読む順番をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

Scene Graphは、「entity（入れ物）を木構造に組んで、component（機能）を付ける」仕組みです。UEFNの`/Verse.org/SceneGraph`と同じ名前の型が、UE6開発版ではエンジンの`EntityFramework`プラグインに入っています。

## 有効にする

`EntityFramework`プラグインは**Beta**で、**既定では無効**です。`.uproject`で有効にしてあげます。手順は[ProjectSetup](ProjectSetup.md)にまとめています。

Verseの公開APIも、このプラグインが持っています。依存するプラグインは、VerseEngine、VerseSimulation、VerseTags、VerseSpatialMath、MassGameplay、Niagaraなどです。

## モジュールの分かれ方

| モジュール | 役割 |
|---|---|
| Execution | 実行フェーズとTickの土台 |
| Entity | `entity`、`component`、`transform_component`、タグ、プレハブ、ネット複製、Mass連携 |
| EntitySimulation | Verseの`agent` / `player` |
| Component | 標準コンポーネント（メッシュ、ライト、当たり判定、音、キーフレーム移動など） |
| ActorEntity | AActorとの橋渡し |
| EntityLevel | レベルごとのエンティティの入れ物 |
| EntityStreaming | セル単位のストリーミング |
| EntityRegistry | 子孫・祖先の検索 |
| EntityModifiers | イージングなどのmodifier |
| EntityEditor / EntityPrefabEditor | エディタ用API、プレハブエディタ |

## 先に知っておくと迷わないこと

`component`の基底クラスと`transform_component`は、ComponentモジュールではなくEntityモジュールにあります。Componentモジュールは、名前から想像するのと違って「標準コンポーネント集」です。

v44.00以降の条件では、`entity`自身が`origin`を実装しています。

また、エンティティのAPIの多くは拡張メソッドです。`GetGlobalTransform`、`FindDescendantEntities`、`FindOverlapHits`などは、機能ごとに別の宣言ファイルに分かれています。

## 関連

読む順番の目安です。

1. [Entity](Entity.md) — ライフサイクル、親子、シーンイベント
2. [Component](Component.md) — 通知の順、キー型、Tick
3. [BuiltinComponents](BuiltinComponents.md) — 標準コンポーネント
4. [ActorBridge](ActorBridge.md) — AActorとの橋渡し
5. [Prefab](Prefab.md)
6. [Execution_Simulation](Execution_Simulation.md) — 実行順序、Mass、複製
7. [Streaming_Registry](Streaming_Registry.md)
8. [EditorSubsystem_MCP](EditorSubsystem_MCP.md) — MCP / Pythonからの操作
9. [UEFN_Diff](UEFN_Diff.md) — UEFNとの違い
10. [Collision](Collision.md)
11. [ProjectSetup](ProjectSetup.md) — 遊べる最小プロジェクト
