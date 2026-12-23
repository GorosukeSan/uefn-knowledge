# hearing_data

> Summary: Hearing perception data.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Hearing perception data.
hearing_data<public> := class<castable>:
    # Loudness at the source, in decibels.
    Loudness<public>:float

    # Global position the sound came from, at observation time.
    Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Tags classifying this sound.
    SoundTags<public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Loudness` | `Loudness<public>:float` | Loudness at the source, in decibels. |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position the sound came from, at observation time. |
| `SoundTags` | `SoundTags<public>:[]tag = external {}` | Tags classifying this sound. |

## Specification
- In the editor: `GetPassiveHearingData` of the `PassiveEmissionLoudness=50` emitter is `loudness=50`, `Position` matches the entity position, `tags=0`.

## Notes
- Experimental (`@experimental`) feature.
