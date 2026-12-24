# touch_data

> Summary: Touch perception data. Carries the underlying collision_hit verbatim so consumers get impulse, contact location, normal, other-entity reference, and any other collision fields the platform exposes.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Hit` | `Hit<public>:collision_hit` | The collision hit that produced this detection. |

## Declaration
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception data. Carries the underlying collision_hit verbatim so consumers get impulse, contact location, normal,
# other-entity reference, and any other collision fields the platform exposes.
touch_data<public> := class<castable>:
    Hit<public>:collision_hit
```

## Fields
| Field | Description |
|---|---|
| `Hit` | [collision_hit](../collision_hit/README.md). `SourceMeshHandle` = the detector-side mesh, `TargetMeshHandle` = the other (emitter-side) mesh, `ContactPoints` = the contact point |

## Where to get it
- `touch_detection_event.TouchData` (the value at the moment the state changed)
- [GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md) called on the event's `Detector` (latest value while in contact)
