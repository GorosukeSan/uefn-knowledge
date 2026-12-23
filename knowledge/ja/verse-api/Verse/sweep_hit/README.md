# sweep_hit

> 要約: スイープの結果 1 件（当たった距離・接点・法線・相手の component と体積）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SourceComponent` | `SourceComponent<native><public>:?component` | The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceGloba |
| `SourceVolume` | `SourceVolume<native><public>:collision_volume` | The source volume (query input). |
| `SourceStartGlobalTransform` | `SourceStartGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform` | The source volume transform at the start of the sweep. |
| `SourceHitTranslation` | `SourceHitTranslation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The world-space translation (relative to SourceStartGlobalTransform) of SourceVolume when it touches TargetVolume. |
| `TargetComponent` | `TargetComponent<native><public>:component` | The component that was hit by SourceVolume. |
| `TargetVolume` | `TargetVolume<native><public>:collision_element` | The volume that was hit by SourceVolume. |
| `SourceMeshHandle` | `SourceMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the source end of the hit |
| `TargetMeshHandle` | `TargetMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the target end of the hit |
| `SourceHitDistance` | `SourceHitDistance<native><public>:float = external {}` | The Distance along the sweep at which SourceVolume touches TargetVolume. |
| `ContactPosition` | `ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The point of contact between SourceVolume and TargetVolume. |
| `ContactNormal` | `ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The normal on TargetVolume at the HitPosition. |
| `ContactFaceNormal` | `ContactFaceNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | If TargetVolume is a polygonal object (mesh, convex hull, etc.) and the contact point is on an edge or vertex, this is the most-opposing face normal of the face |

## 宣言
```verse
# /Verse.org/SceneGraph
# The results of a sweep query. See entity.FindSweepHits(). We will get one sweep_hit for each intersection of any volume in SourceVolumes with any other volume.
sweep_hit<native><public> := struct<epic_internal>:
    SourceComponent<native><public>:?component
    SourceVolume<native><public>:collision_volume
    SourceStartGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform
    SourceHitTranslation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    TargetComponent<native><public>:component
    TargetVolume<native><public>:collision_element
    @available {MinUploadedAtFNVersion := 4300}
    SourceMeshHandle<public>:mesh_part_handle
    @available {MinUploadedAtFNVersion := 4300}
    TargetMeshHandle<public>:mesh_part_handle
    SourceHitDistance<native><public>:float = external {}
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactFaceNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

## フィールド
| フィールド | 内容 | 実機（v43.10） |
|---|---|---|
| `SourceComponent` | 動かした側の component（単体の体積なら false） | ③ の点 Sweep で false |
| `SourceStartGlobalTransform` | 動かし始めの transform | 実機では見ていない |
| `SourceHitTranslation` | 当たったときの、開始位置からの移動量（ワールド） | 実機では見ていない |
| `TargetComponent` / `TargetVolume` | 当たった相手 | — |
| `SourceMeshHandle` / `TargetMeshHandle` | 両端の [mesh_part_handle](../mesh_part_handle/README.md) | Overlap と同じ対応 |
| `SourceHitDistance` | 当たるまでの距離（cm） | 100cm の cube 同士、中心間 300 → 200。最初から重なっていれば 0 |
| `ContactPosition` | 接触点 | 中心 Up=600 の cube に上から点 → Up=650（上面） |
| `ContactNormal` | 相手側の法線 | 実機では見ていない |
| `ContactFaceNormal` | 辺・頂点に当たったときの、最も向かい合う面の法線 | 実機では見ていない |

## 注意点
- 距離の近い順に並ぶ。entity の形（①②）では最後の 1 件がブロック（digest）。

## 関連
- [entity.FindSweepHits](../entity/FindSweepHits.md) / [overlap_hit](../overlap_hit/README.md)

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `cube の手前 300 から +Forward へ 600、半径 10 の球をスイープ` → `distance=240.000000 contact=(L=0.000000,U=2000.000000,F=850.000000) normal=(L=0.000000,U=0.000000,F=-1.000000) hitTranslation=(L=0.000000,U=0.000000,F=240.000004) sourceComp=none`
- 片側だけ確認（v44.00 実機）: プレイヤーへ点の Sweep をすると、根から高さ -60〜+70 で当たり、ContactPosition の前後の距離は 17〜32 cm（半径 32 cm・高さ ±75 cm のカプセルの形に合う）。+85 cm より上と、左右 40 cm ずらした線は当たらない。
