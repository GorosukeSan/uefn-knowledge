# 当たった相手が誰かをhandleから調べる

> 要約: FindOverlapHitsやFindSweepHitsの結果から、当たった相手のentityやメッシュ、それがどのプレイヤーかを取り出したい場合のまとめです。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（実機で確かめたのはv43.12とv44.00のプレイセッション、1人）。サンプルコードは型チェックまでで、UEFNでは動かしていません

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 付けた entity の周りの球に人が入ったら、1 回だけ知らせる
proximity_sensor_component<public> := class<final_super>(component):
    @editable
    RadiusCentimeters:float = 200.0

    @editable
    CheckSeconds:float = 0.2

    var Inside:[agent]logic = map{}

    OnSimulate<override>()<suspends>:void =
        loop:
            Scan()
            Sleep(CheckSeconds)

    OnEndSimulation<override>():void =
        set Inside = map{}
        (super:)OnEndSimulation()

    Scan():void =
        Here := Entity.GetGlobalTransform()
        Area := collision_sphere{Radius := RadiusCentimeters}
        var Now:[agent]logic = map{}
        for:
            Hit : Entity.FindOverlapHits(Here, Area)
            # handle から相手の entity を取り、持ち主がいる物だけに絞る
            Body := Hit.TargetMeshHandle.GetEntity[]
            Agent := Body.GetComponent[possessable_component].Agent?
        do:
            if (set Now[Agent] = true):
        for (Agent -> IsThere : Now, not Inside[Agent]):
            Print("人が近づきました")
        # いない人は Now に無いので、そのまま置き換える
        set Inside = Now
```

自分の周り2mの球に人が入ったら、1回だけ知らせるcomponentです。当たりの結果は相手を直接くれるのではなく、handleをくれます。`TargetMeshHandle.GetEntity[]`で相手のentityを取り出します。

プレイヤーに当たった場合、取れるのはキャラクターのentityです。playerのentityではないので、`possessable_component`の`Agent?`で人に変換しています。手に持ったアイテムも別のhandleとして返るので、この絞り込みが要ります。

## 分かったこと

### 型の関係
```
entity_handle                          … GetEntity[]
 └ component_handle(t:subtype(component)) … GetComponent[]
    └ component_handle(mesh_component)
       └ mesh_part_handle
```
どれも自分では作れず、継承もできません。手に入るのは当たりの結果の中だけです。`=`で比べたりmapのキーにしたりもできないので、取り出したentityやcomponentで比べます。

`overlap_hit`と`sweep_hit`は、`SourceMeshHandle`（自分側）と`TargetMeshHandle`（相手側）を持っています。

### 何が取れるか
| 状況 | SourceMeshHandle | TargetMeshHandle |
|---|---|---|
| entity同士（`FindOverlapHits()` / `FindSweepHits(D)`） | 自分のメッシュと自分 | 相手のメッシュと相手 |
| 球などの形を渡した場合 | `GetComponent[]`は失敗します | 相手による |
| 相手がキャラクター | — | `GetComponent[]`は失敗。`GetEntity[]`はキャラクターのentity |
| 相手をシーンから外した後 | — | まだ成功して、外した物が返ります |

形を渡したOverlapでは、`SourceMeshHandle.GetEntity[]`はsimulation entityを返しました。呼んだentityではありません。

### プレイヤーに当たったとき
プレイヤー1人につき、返るhandleは1つです。頭や胴のような部位や、衣装ごとには分かれません。当たる形は半径約32cm、中心から上下約75cmのカプセル1つ分とみなせます。

手に持ったアイテムは、アイテムのentityと`mesh_component`を持つ別のhandleになります。

### コンパイルでの注意
`GetEntity[]`は`<reads>`なので、`<computes>`の関数からは呼べません（V3512）。`<transacts>`の関数からは呼べます。

## 置き方
1. 調べたい場所にentityを置きます。
2. `proximity_sensor_component`を付けます。
3. RadiusCentimetersで範囲の大きさを決めます。

## 「こうしたい」のとき

### 自分のどのメッシュが当たったかも知りたい
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# mesh を持つ entity に付ける。前へ動かしたと仮定して、当たる mesh を調べる
forward_probe_component<public> := class<final_super>(component):
    @editable
    DistanceCentimeters:float = 300.0

    OnSimulate<override>()<suspends>:void =
        # 移動量はワールド空間で渡すので、entity の向きから前を求める
        Ahead := Entity.GetGlobalTransform().Rotation.GetForwardAxis() * DistanceCentimeters
        for:
            Hit : Entity.FindSweepHits(Ahead)
            Mine := Hit.SourceMeshHandle.GetComponent[]
            Other := Hit.TargetMeshHandle.GetEntity[]
            Mine.Entity = Entity
            Other <> Entity
        do:
            Print("前に何かあります")
```

自分側のメッシュが要るときは、形を渡さない`FindOverlapHits()`や`FindSweepHits(D)`を使います。形を渡すと`SourceMeshHandle.GetComponent[]`が失敗するからです。なお、cubeでのSweepは手前の1つまで、点の形でのSweepは後ろの物も返りました。

### handleを取っておいて後で読みたい
`?mesh_part_handle`の変数に入れておけます。ただし相手を外した後も読めてしまうので、使う前に`IsInScene[]`などで確かめてください。

## 気をつけること
- 相手の`Queryable`がfalseだったり、`Disable()`中だったりすると当たりません。`Collidable`がfalseでも当たります。
- 子entityのメッシュは、親から呼んだ当たり判定の自分側には使われません。メッシュのない親から呼んでも0件でした。
- `touch_detector_component`（`@experimental`）も`collision_hit`でhandleをくれます。ただ、キャラクターを乗せたり隣に置いたりしてもイベントは来ませんでした（v43.12）。理由はまだ分かっていません。

## 確認したこと
- 片側だけ確認（v43.12、1人）: 「何が取れるか」の表、handleの型と制限、当たらない条件、touchのイベントが来なかったこと。
- 片側だけ確認（v44.00、1人）: プレイヤーに当たったときのhandleの数と中身、カプセルの大きさ（当たった位置からの計算）。
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: サンプルを組み立てた形のままでの動き、2人以上、しゃがみやエモート中の当たりの形。

## 関連
- [MeshCollision](MeshCollision.md)
- [PlayerEntity](PlayerEntity.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [mesh_part_handle](../../verse-api/Verse/mesh_part_handle/README.md)
- [overlap_hit](../../verse-api/Verse/overlap_hit/README.md)
- [sweep_hit](../../verse-api/Verse/sweep_hit/README.md)
