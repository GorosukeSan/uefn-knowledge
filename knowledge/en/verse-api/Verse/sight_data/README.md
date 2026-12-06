# sight_data

> Summary: Sight perception data.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Sight perception data.
sight_data<public> := class<castable>:
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Clarity` | `Clarity<public>:float = external {}` | Perceived clarity of the entity from `0.0` (invisible) to `1.0` (fully clear). |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position of the represented entity when the event was delivered. |
| `DetectorPosition` | `DetectorPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position of the detector when the event was delivered. |

## Notes
- Experimental (`@experimental`) feature.
