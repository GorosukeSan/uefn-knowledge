# AActor と Scene Graph の連携（SimulationEntity / LevelEntity / ActorEntity、UE6）

> 要約: UE6で、ふだんのアクターとScene Graphのentityを一緒に使いたい人向けです。どこがルートになるのか、アクターの何がentity側へ渡るのか、なぜ`GetParent[]`が失敗するのかをまとめています。
> 対象: UE6 開発版（main、2026-11）

通常のUnrealのアクターと、Scene Graphのentityは、同じワールドで併用できます。2つをつなぐための仕組みが用意されています。

```
UWorld
 ├─ simulation_entity を持つアクター（ルート）
 │     ├─ level_entity（レベルごとに 1 つ）→ 配置した entity
 │     └─ アクター連携で作られた entity
 └─ 通常のアクター
```

大事なのは、entityはAActorではないという所です。アクターのほうがentityのツリーのルートを持っています。ルートのsimulation_entityの下には、レベルごとにlevel_entityが1つ入ります。

アクターに`ActorEntityComponent`を使う連携を設定すると、対応するentityが作られて、既存のアクターをentity側から扱えるようになります。連携のルールが無いアクターや、「しない」設定のアクターは対象外です。

## ルートの取得

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

census_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Root := Entity.GetSimulationEntity[]):
            var Count:int = 0
            for (Found : Root.FindDescendantEntities(entity)):
                set Count += 1
            Print("entities: {Count}")
```

ルートの下にいるentityをすべて数える例です。Verseからは`Entity.GetSimulationEntity[]`で自分のルートを取れます。シーンに入っていない場合は失敗します。

C++の場合は、`UActorEntitySubsystem::FindEntityForActor`でアクターに対応するentityを探せます。ゲーム側で独自のブリッジを登録することもできます。

## アクターのイベントとの対応

| アクター側 | entity側 |
|---|---|
| コンポーネント登録の前 | Initialize、シーンへ追加 |
| BeginPlay | BeginSimulation |
| EndPlay | EndSimulation |
| コンポーネント登録の解除 | シーンから削除、Uninitialize |

1つのワールドにsimulation_entityが複数ある場合もあります（サブシミュレーション）。また、level_entityの追加は延期されることがあります。

## 何がentity側へ渡るのか

アクター側のコンポーネントは、次のようにentityのコンポーネントとして扱えます。

| アクター側 | 対応 |
|---|---|
| すべてのアクター | transform、タグ |
| Static Meshコンポーネント | メッシュ |
| Audioコンポーネント | 音 |
| パーティクル系コンポーネント | パーティクル |
| Pawn | プレイヤーやAIによる操作（Possess）。サーバーのみ |
| ランドスケープのコリジョン | ランドスケープ |

通常のプリミティブコンポーネントの物理は、entity側へは渡りません。このバージョンのソースでは無効化されています。

## transformの同期

transformは双方向に同期します。アクター側を動かすと、すぐentityに反映されます。逆にentity側を動かした場合は、物理の前のフェーズで、transformの計算が終わった後にアクターへ反映されます（サーバー）。

そのため、entityを動かした直後の位置がほしいときは、アクター側ではなくentity側のtransformを読みましょう。ちなみに、Pawnは原点をカプセルの中心にするか、足元にするかを選べます。

## GetParentが失敗するとき

`GetParent[]`は、simulation_entityでは必ず失敗します。コンソール変数の`entity.fortnite.BlockSimulationEntityParentGetter`が、デフォルトで有効になっているためです。

クライアント側の連携は、設定やレプリケーションに依存します。entityはサーバーから届くまで存在しないので、最初からあるものと思わないようにしましょう。

## 関連

- [Entity](Entity.md)
- [Execution_Simulation](Execution_Simulation.md)
- [Streaming_Registry](Streaming_Registry.md)
