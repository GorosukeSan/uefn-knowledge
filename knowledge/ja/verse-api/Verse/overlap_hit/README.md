# overlap_hit

> 要約: 重なりの結果 1 件（Source / Target の component・体積・transform）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# The results of an overlap query. See entity.FindOverlapHits(). We will get one overlap_hit for each intersection of any volume in SourceVolumes with any other volume.
overlap_hit<native><public> := struct<epic_internal>:
    # The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceTransform is the transform of SourceVolume used for the overlap test. For single volume inputs like a sphere, the Source volume and transform are just the inputs to the overlap test, and the component is false.
    SourceComponent<native><public>:?component

    # The source volume (query input)
    SourceVolume<native><public>:collision_volume

    # The source volume transform
    SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform

    # The component that was hit by SourceVolume
    TargetComponent<native><public>:component

    # The volume that was hit by SourceVolume
    TargetVolume<native><public>:collision_element

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SourceComponent` | `SourceComponent<native><public>:?component` | The source component and volume (query input). For compound inputs (like an entity hierarchy) this will be a component/volume in that hierarchy. The SourceTrans |
| `SourceVolume` | `SourceVolume<native><public>:collision_volume` | The source volume (query input) |
| `SourceGlobalTransform` | `SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform` | The source volume transform |
| `TargetComponent` | `TargetComponent<native><public>:component` | The component that was hit by SourceVolume |
| `TargetVolume` | `TargetVolume<native><public>:collision_element` | The volume that was hit by SourceVolume |
| `SourceMeshHandle` | `SourceMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the source end of the hit |
| `TargetMeshHandle` | `TargetMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the target end of the hit |

## 宣言
```verse
# /Verse.org/SceneGraph
# The results of an overlap query. See entity.FindOverlapHits(). We will get one overlap_hit for each intersection of any volume in SourceVolumes with any other volume.
overlap_hit<native><public> := struct<epic_internal>:
    SourceComponent<native><public>:?component
    SourceVolume<native><public>:collision_volume
    SourceGlobalTransform<native><public>:(/Verse.org/SpatialMath:)transform
    TargetComponent<native><public>:component
    TargetVolume<native><public>:collision_element
    @available {MinUploadedAtFNVersion := 4300}
    SourceMeshHandle<public>:mesh_part_handle
    @available {MinUploadedAtFNVersion := 4300}
    TargetMeshHandle<public>:mesh_part_handle
```
- `struct<epic_internal>`: 自分では作れない（結果として受け取るだけ）。

## フィールド
| フィールド | 内容 | 実機（v43.10） |
|---|---|---|
| `SourceComponent` | 問い合わせ側の component。単体の体積を渡したときは false | entity の形（①②）では自分のメッシュ、体積の形（③）では false |
| `SourceVolume` | 問い合わせ側の体積 | 実機では見ていない |
| `SourceGlobalTransform` | `SourceVolume` を判定に使ったときの transform | 実機では見ていない |
| `TargetComponent` | 当たった相手の component | 相手のメッシュ |
| `TargetVolume` | 当たった相手の体積 | 実機では見ていない |
| `SourceMeshHandle` | 問い合わせ側の端（[mesh_part_handle](../mesh_part_handle/README.md)） | ①②: 自分のメッシュと自分。③: component なし、entity は simulation entity |
| `TargetMeshHandle` | 相手の端 | 相手のメッシュと entity（`TargetComponent` と同じもの） |

## 関連
- [entity.FindOverlapHits](../entity/FindOverlapHits.md) / [sweep_hit](../sweep_hit/README.md) / `MeshPartHandle`

## 実機での挙動
- 片側だけ確認（v44.00 実機）: プレイヤーの根に置いた球の Overlap で、プレイヤーのヒットは 1 件だけ（TargetComponent = キャラ entity の transform_component、TargetVolume は 4 つの公開の形のどれにもキャストできない置き物）。
- 片側だけ確認（v44.00 実機）: `体積で調べた overlap_hit の中身（B に当たったもの）` → `sourceComp=none sourcePos=(L=0.000000,U=2000.000000,F=750.000000) targetIsMesh=true targetSphere=false`
