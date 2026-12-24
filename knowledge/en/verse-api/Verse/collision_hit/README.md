# collision_hit

> Summary: The result of a physical collision: who hit whom, and at which points.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
You receive it as `Hit` on the [touch_data](../touch_data/README.md) from touch detection. You cannot create one.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach to the entity that receives the touch_detector_component's events
bump_reporter_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Touch := touch_detection_event[SceneEvent]
            Hit := Touch.TouchData.Hit
            Other := Hit.TargetMeshHandle.GetEntity[]
            Other.IsInScene[]
        then:
            Print("contacts: {Hit.ContactPoints.Length}")
        false
```

`Source` is the side that raised the event and `Target` is the other one. Both are [mesh_part_handle](../mesh_part_handle/README.md)s, so turn them into an `entity` with `GetEntity[]` first.

## Behavior and notes
- It did not arrive for contact with characters (v43.12). To know that a player touched something, use `EntityEnteredEvent` on [mesh_component](../mesh_component/README.md).
- It is `@experimental`, so you cannot use it in a published island.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SourceMeshHandle` | `mesh_part_handle` | The mesh on the side that raised the event |
| `TargetMeshHandle` | `mesh_part_handle` | The other mesh |
| `ContactPoints` | `[]contact_point` | The points where they touched |

## Related
- [contact_point](../contact_point/README.md)
- [touch_detector_component](../touch_detector_component/README.md)
