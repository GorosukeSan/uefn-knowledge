# AActor と Scene Graph の橋渡し（SimulationEntity / LevelEntity / ActorEntity、UE6）

> 要約: UE6で、ふだんのアクターとScene Graphのentityを一緒に使いたい人向けです。どこが根になるのか、アクターの何がentity側へ渡るのか、なぜ`GetParent[]`が失敗するのかをまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

通常のUnrealのアクターと、Scene Graphのentityは、同じワールドで併用できます。そのための橋渡しの層があります。

```
UWorld
 ├─ simulation_entity を抱えるアクター（根）
 │     ├─ level_entity（レベルごとに 1 つ）→ 配置した entity
 │     └─ アクター連携で作られた entity
 └─ 通常のアクター
```

大事なのは、entityはAActorではないという所です。アクターのほうがentityの木の根を抱えています。根のsimulation_entityの下には、レベルごとにlevel_entityが1つ入ります。

アクターに`ActorEntityComponent`を使う連携を設定すると、対応するentityが作られて、既存のアクターをentity側から扱えるようになります。連携のルールが無いアクターや、「しない」設定のアクターは対象外です。

## 根をたどる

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

根の下にいるentityを全部数える例です（未検証）。Verseからは`Entity.GetSimulationEntity[]`で自分の根を取れます。シーンに入っていない場合は失敗します。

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

アクター側のコンポーネントは、次のようにentityのコンポーネントとして橋渡しされます。

| アクター側 | 対応 |
|---|---|
| すべてのアクター | transform、タグ |
| Static Meshコンポーネント | メッシュ |
| Audioコンポーネント | 音 |
| パーティクル系コンポーネント | パーティクル |
| Pawn | 乗り移り（サーバーのみ） |
| ランドスケープのコリジョン | ランドスケープ |

一般のプリミティブの物理は橋渡しされません。この版のソースでは無効化されています。

## transformの同期

transformは双方向に同期します。アクター側を動かすと、すぐentityに反映されます。逆にentity側を動かした場合は、物理の前のフェーズで、transformの計算が終わった後にアクターへ反映されます（サーバー）。

そのため、entityを動かした直後にアクター側の位置を読むと、まだ反映されていないことがあります（未検証）。ちなみに、Pawnは原点をカプセルの中心にするか、足元にするかを選べます。

## GetParentが失敗するとき

`GetParent[]`は、simulation_entityでは必ず失敗します。コンソール変数の`entity.fortnite.BlockSimulationEntityParentGetter`が、既定で有効になっているためです。

クライアント側の連携は、設定や複製に依存します。entityはサーバーから届くまで存在しないので、最初からあるものと思わないようにしましょう。

## 確認したこと
- 未検証: entityを数える例と、動かした直後のアクター側の位置。
- ソースで確認: 上に挙げていない内容。

## 関連

- [Entity](Entity.md)
- [Execution_Simulation](Execution_Simulation.md)
- [Streaming_Registry](Streaming_Registry.md)
