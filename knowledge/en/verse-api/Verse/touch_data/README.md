# touch_data
> Summary: How the contact happened. It holds a single [collision_hit](../collision_hit/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
It arrives as `TouchData` in a [touch_detection_event](../touch_detection_event/README.md). For the position of a spark, use `ContactPoints` in `Hit`.

If you only need to know who touched, `DetectedEntity` in the event is enough. In `Hit`, `SourceMeshHandle` is the mesh on the detector side and `TargetMeshHandle` the mesh that touched it.

## Behavior and notes
The values are from the moment contact began or ended. For contact points that move while touching, ask again with [GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md).

The type is experimental, so an island using it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception data. Carries the underlying collision_hit verbatim so consumers get impulse, contact location, normal, other-entity reference, and any other collision fields the platform exposes.
touch_data<public> := class<castable>:
    # The collision hit that produced this detection.
    Hit<public>:collision_hit
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Hit` | `collision_hit` | The collision that caused the touch. |

## Related
- [touch_detection_event](../touch_detection_event/README.md)
- [touch_detector_component](../touch_detector_component/README.md)
- [collision_hit](../collision_hit/README.md)
