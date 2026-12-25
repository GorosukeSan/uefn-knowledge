# entity.FindSweepHits

> 要約: 「ここからここまで動かしたら何に当たるか」を、動かさずに調べます。自分で動かす物を壁の手前で止めたり、点を飛ばしてレイキャストの代わりにしたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

| 渡す物 | 何を動かすか | 返る範囲 |
| --- | --- | --- |
| 移動量 | 自分のメッシュを今の位置から | 最初に止められる相手まで |
| 移動量と`transform` | 自分のメッシュを指定した位置から | 最初に止められる相手まで |
| 移動量、`transform`、`collision_volume` | 渡した形だけ | 道のりで当たる全部 |

移動量は行き先の座標ではなく、ワールドの向きでの差（cm）です。結果は近い順に並びます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 落とし物の entity に付ける。真下の床を探して、その上に下ろす
snap_to_floor_component<public> := class<final_super>(component):
    @editable
    MaxDropCentimeters:float = 1000.0

    OnSimulate<override>()<suspends>:void =
        if (FloorPosition := FindFloorBelow[]):
            var NewTransform:transform = Entity.GetGlobalTransform()
            set NewTransform.Translation = FloorPosition
            Entity.SetGlobalTransform(NewTransform)
        else:
            Print("snap_to_floor: no floor below")

    # 近い順に並ぶので、自分以外の最初の 1 件が床
    FindFloorBelow()<transacts><decides>:vector3 =
        Start := Entity.GetGlobalTransform()
        Down := vector3{Up := -MaxDropCentimeters}
        Floors := for:
            Hit : Entity.FindSweepHits(Down, Start, collision_point{})
            Hit.TargetMeshHandle.GetEntity[] <> Entity
        do:
            Hit.ContactPosition
        Floors[0]
```

`collision_point{}`を渡すと、太さのない線で調べられます。近い順なので、欲しい条件で絞った先頭がいちばん手前です。当たった場所は`ContactPosition`、面の向きは`ContactNormal`、そこまでの距離は`SourceHitDistance`で読めます。効く設定や相手の絞り方は、[レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)にまとめています。

## 動きと注意点
**奥の相手まで欲しいなら、形を渡します。** 自分のメッシュを動かす形で一直線に並んだ2つを調べると、手前の1つしか返りませんでした。同じ線を点で調べると、2つとも返りました（v43.12）。

**最初から重なっている相手は、距離0で返ります。** 床に置いた物を動かすときの床などが当てはまります。壁までの距離として使う前に、距離0の結果をどう扱うか決めておきます。

**自分のメッシュを動かす形は、子のメッシュを動かしません。** 親にメッシュが無く、子にだけある`entity`では0件でした（v43.12）。メッシュの付いた子の方から呼ぶか、形を渡します。

**自分や自分の子にも当たります。** 形を渡したときは自分自身、メッシュを動かす形でも自分の子が結果に入ることがあります（v43.12）。サンプルのように、条件で外してください。

**`Queryable`がfalseのメッシュと、`Disable()`したメッシュは素通りします。** `Collidable`だけをfalseにしたメッシュには当たります（v43.12）。

キャラクターの`entity`は、自分のメッシュで調べる形では何も見つかりませんでした（v44.00）。人の足元や前方を調べるときは、点や形を渡します。

## 宣言
```verse
# /Verse.org/SceneGraph
# Find objects in the scene that would intersect this entity if it were swept from its location along the Displacement vector.
# Returns the first object interacting as collision_interaction.Block, and all objects interacting as collision_interaction.Overlap
# encountered before the first block. Hits are sorted by hit distance, so the blocking hit will be last.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3)<transacts>:generator(sweep_hit) = external {}

# 上と同じ動き（GlobalTransform から動かす）
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(sweep_hit) = external {}

# Find all objects in the scene that would intersect Volume if they were swept from GlobalTransform along the Displacement vector
# Hits are sorted by hit distance. NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(sweep_hit) = external {}
```

## 関連
- [レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)
- [当たった相手を取り出す](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [当たり判定の決まり](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
