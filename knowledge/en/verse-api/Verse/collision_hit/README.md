# collision_hit

> Summary: The result of a collision in the physics engine. See has_collision::GetCollisionEvent()
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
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

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SourceMeshHandle` | `SourceMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the source end of the hit |
| `TargetMeshHandle` | `TargetMeshHandle<public>:mesh_part_handle` | Handle to the mesh part on the target end of the hit |
| `ContactPoints` | `ContactPoints<native><public>:[]contact_point` | Array of physical contact points between the two meshes/mesh_parts. |

## Declaration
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
- `@experimental`: usable only in projects that allow experimental features (not usable on a published island).

## Fields
| Field | Description |
|---|---|
| `SourceMeshHandle` | The side that emitted the collision event (for touch, the detecting side's mesh) |
| `TargetMeshHandle` | The other side (for touch, the mesh of the entity that has the emitter, or of its descendants) |
| `ContactPoints` | Array of [contact_point](../contact_point/README.md) |

## Where to get it
- `TouchData.Hit` of [touch_detection_event](../touch_detection_event/README.md), and `Hit` of [GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md) called on the event's `Detector`.

## Behavior in the editor (v43.12)
- The value could not be received. No collision event arrived for a character × the detecting floor or wall. For details see [touch_detector_component](../touch_detector_component/README.md).

## Related
- [contact_point](../contact_point/README.md) / [touch_data](../touch_data/README.md) / `MeshPartHandle`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# The collision partner entity (fails if it cannot be obtained)
TargetOf(H:collision_hit)<reads><decides>:entity =
    H.TargetMeshHandle.GetEntity[]
```
