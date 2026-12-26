# sweep_hit

> 要約: [FindSweepHits](../entity/FindSweepHits.md)が返す、「動かしたら何に、どこで当たるか」の1件分です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
当たった相手だけでなく、場所と面の向きが入っているのが[overlap_hit](../overlap_hit/README.md)との違いです。着弾の跡を置く、壁で跳ね返す、床の上に物を下ろす、といった処理に使います。

| 知りたいこと | 読む物 |
| --- | --- |
| 相手の`entity` | `TargetMeshHandle.GetEntity[]` |
| 触れた点 | `ContactPosition` |
| 当たった面の向き | `ContactNormal` |
| 当たるまでに進める距離 | `SourceHitDistance` |

## 使い方
壁や床に当たるたびに跳ね返りながら、まっすぐ飛び続ける球の例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

bouncing_ball_component<public> := class<final_super>(component):

    @editable
    RadiusCentimeters:float = 25.0

    @editable
    StartVelocity:vector3 = vector3{Forward := 600.0, Left := 200.0}

    OnSimulate<override>()<suspends>:void =
        var Velocity:vector3 = StartVelocity
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            Move := Velocity * (Now - LastTime)
            set LastTime = Now
            if (Hit := FindWall[Move]):
                set Velocity = ReflectVector(Velocity, Hit.ContactNormal)
            else:
                Current := Entity.GetGlobalTransform()
                NewTransform := transform:
                    Translation := Current.Translation + Move
                    Rotation := Current.Rotation
                    Scale := Current.Scale
                Entity.SetGlobalTransform(NewTransform)

    # 近い順に並ぶので、残った先頭がいちばん手前
    FindWall(Move:vector3)<transacts><decides>:sweep_hit =
        Start := transform{Translation := Entity.GetGlobalTransform().Translation}
        Ball := collision_sphere{Radius := RadiusCentimeters}
        Walls := for:
            Hit : Entity.FindSweepHits(Move, Start, Ball)
            Hit.TargetMeshHandle.GetEntity[] <> Entity
            # 離れていく面は無視する。跳ね返った直後に同じ壁へ張り付かない
            DotProduct(Move, Hit.ContactNormal) < 0.0
        do:
            Hit
        Walls[0]
```

## 動きと注意点
- `SourceHitDistance`は、形の表面ではなく形そのものが進む距離です。v44.00で、300cm先の1辺100cmの箱へ半径10cmの球を動かすと、300から箱の半分と球の半径を引いた240cmでした。球の中心をその距離だけ進めれば、ちょうど触れる位置になります。始めから重なっている相手では0になります（v43.10）。
- `SourceComponent`は、`entity`のメッシュで調べたときに、どの`component`が当たったかを示します。形を渡して調べたときは空です。
- 箱の角や辺に当たると、`ContactNormal`は面にまっすぐとは限りません。どの面に当たったかで決めたいときは、`ContactFaceNormal`を使います。
- キャラクターは、見た目の形ではなく縦長のカプセルとして当たります。v44.00では、半径約32cm、カプセルの中心から上下に約75cmでした。頭の先や広げた腕には当たりません。

## 宣言
```verse
# The results of a sweep query. See entity.FindSweepHits(). We will get one sweep_hit for each intersection of any volume in SourceVolumes with any other volume.
sweep_hit<native><public> := struct<epic_internal>:
    # The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceGlobalTransform is the transform of SourceVolume at the start of the sweep. For single volume inputs like a sphere, the volume and transform are just the inputs to the sweep, and the component is false.
    SourceComponent<native><public>:?component

    # The source volume (query input).
    SourceVolume<native><public>:collision_volume

    # The source volume transform at the start of the sweep.
    SourceStartGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform

    # The world-space translation (relative to SourceStartGlobalTransform) of SourceVolume when it touches TargetVolume.
    SourceHitTranslation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # The component that was hit by SourceVolume.
    TargetComponent<native><public>:component

    # The volume that was hit by SourceVolume.
    TargetVolume<native><public>:collision_element

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle

    # The Distance along the sweep at which SourceVolume touches TargetVolume.
    SourceHitDistance<native><public>:float = external {}

    # The point of contact between SourceVolume and TargetVolume.
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # The normal on TargetVolume at the HitPosition.
    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # If TargetVolume is a polygonal object (mesh, convex hull, etc.) and the contact point is on an edge or vertex, this is the most-opposing face normal of the faces that share that edge or vertex. Otherwise it is the same as HitNormal.
    ContactFaceNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TargetMeshHandle` | `mesh_part_handle` | 当たった相手のメッシュ。`GetEntity[]`で相手を取り出す。 |
| `TargetComponent` | `component` | 当たった相手の`component`。 |
| `TargetVolume` | `collision_element` | 当たった相手の形。 |
| `ContactPosition` | `vector3` | 触れた点（ワールド）。 |
| `ContactNormal` | `vector3` | 触れた点での面の向き。 |
| `ContactFaceNormal` | `vector3` | 角や辺に当たったときに、いちばん正面にある面の向き。 |
| `SourceHitDistance` | `float` | 当たるまでに進んだ距離（cm）。 |
| `SourceHitTranslation` | `vector3` | 当たるまでに進んだ移動量。 |
| `SourceStartGlobalTransform` | `transform` | 動かし始めの位置。 |
| `SourceVolume` | `collision_volume` | 動かした形。 |
| `SourceComponent` | `?component` | 動かした側の`component`。形を渡したときは`false`。 |
| `SourceMeshHandle` | `mesh_part_handle` | 動かした側のメッシュ。 |

## 関連
- [レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)
- [当たった相手を取り出す](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
- [スイープの使い方（learn.gorosuke.net）](https://learn.gorosuke.net/useful-api/entity/sweep-hits/)
