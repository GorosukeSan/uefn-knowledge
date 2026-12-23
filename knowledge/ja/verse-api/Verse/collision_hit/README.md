# collision_hit

> 要約: The result of a collision in the physics engine. See has_collision::GetCollisionEvent()
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# The result of a collision in the physics engine. See has_collision::GetCollisionEvent()
collision_hit<native><public> := struct<epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the source end of the hit
    SourceMeshHandle<public>:mesh_part_handle

    @available {MinUploadedAtFNVersion := 4300}
    # Handle to the mesh part on the target end of the hit
    TargetMeshHandle<public>:mesh_part_handle

    # Array of physical contact points between the two meshes/mesh_parts.
    ContactPoints<native><public>:[]contact_point
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SourceMeshHandle` | `SourceMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the source end of the hit |
| `TargetMeshHandle` | `TargetMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the target end of the hit |
| `ContactPoints` | `ContactPoints<native><public>:[]contact_point` | Array of physical contact points between the two meshes/mesh_parts. |

## 宣言
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
@experimental
# The result of a collision in the physics engine. See has_collision::GetCollisionEvent()
collision_hit<native><public> := struct<epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    SourceMeshHandle<public>:mesh_part_handle
    @available {MinUploadedAtFNVersion := 4300}
    TargetMeshHandle<public>:mesh_part_handle
    # Array of physical contact points between the two meshes/mesh_parts.
    ContactPoints<native><public>:[]contact_point
```
- `@experimental`: 実験的機能を許可したプロジェクトでだけ使える（公開する島では使えない）。

## フィールド
| フィールド | 内容 |
|---|---|
| `SourceMeshHandle` | 衝突イベントを出した側（touch では検知側の mesh） |
| `TargetMeshHandle` | 相手側（touch では emitter を持つ entity かその子孫の mesh） |
| `ContactPoints` | [contact_point](../contact_point/README.md) の配列 |

## どこで手に入るか
- v43.10: `touch_detection_event.TouchData.Hit` / `touch_detector_component.GetCurrentTouchData[Emitter].Hit`。

## 実機での挙動（v43.12）
- 値を受け取れていない。キャラクター × 検知側の床・壁では衝突イベントが来なかった。詳しくは [touch_detector_component](../touch_detector_component/README.md)。

## 関連
- [contact_point](../contact_point/README.md) / [touch_data](../touch_data/README.md) / `MeshPartHandle`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 衝突相手の entity（取れなければ失敗）
TargetOf(H:collision_hit)<reads><decides>:entity =
    H.TargetMeshHandle.GetEntity[]
```
