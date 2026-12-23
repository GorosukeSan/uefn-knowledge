# sight_data

> Summary: Sight perception data.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Clarity` | `Clarity<public>:float = external {}` | Perceived clarity of the entity from `0.0` (invisible) to `1.0` (fully clear). |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position of the represented entity when the event was delivered. |
| `DetectorPosition` | `DetectorPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position of the detector when the event was delivered. |

## Specification
- In the editor: `GetSightData` called from a point 500 in front is `clarity=1.000000`, `pos` is the emitter's position, and `det` is the passed point. `clarity=1.000000` even from a point 5000 above.
- In the editor: `GetCurrentSightData` of a visible emitter is `clarity=1.000000 pos=(L=-1200,U=2000,F=500)`.

## Notes
- Experimental (`@experimental`) feature.
