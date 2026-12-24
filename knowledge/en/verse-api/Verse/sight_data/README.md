# sight_data
> Summary: How clearly something was seen, and from where to where.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
It arrives as `SightData` in a [sight_detection_event](../sight_detection_event/README.md), with the values at the moment of detection. For new values while the target stays visible, ask [GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md).

To get the distance to the target, use the difference between `Position` and `DetectorPosition`.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SpatialMath }

# Notices at once within 2 m
IsClose(Data:sight_data)<reads><decides>:void =
    Distance(Data.Position, Data.DetectorPosition) <= 200.0
```

## Behavior and notes
`Clarity` ranges from 0 to 1, but in v44.00 it was 1.0 at both 500 cm and 5000 cm. To make distant targets harder to notice, use the distance measured as above instead of `Clarity`.

The type is experimental, so an island using it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Sight perception data.
sight_data<public> := class<castable>:
    # Perceived clarity of the entity from `0.0` (invisible) to `1.0` (fully clear).
    Clarity<public>:float = external {}

    # Global position of the represented entity when the event was delivered.
    Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Global position of the detector when the event was delivered.
    DetectorPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Clarity` | `float` | How clear it is. 0 is invisible, 1 fully clear. |
| `Position` | `(/Verse.org/SpatialMath:)vector3` | Position of what was seen. |
| `DetectorPosition` | `(/Verse.org/SpatialMath:)vector3` | Position of the detector. |

## Related
- [sight_detection_event](../sight_detection_event/README.md)
- [sight_emitter_component](../sight_emitter_component/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
