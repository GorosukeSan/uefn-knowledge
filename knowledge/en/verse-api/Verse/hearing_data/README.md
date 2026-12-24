# hearing_data
> Summary: A sound's loudness, where it came from, and what kind it is.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
You use it in two situations: receiving it as `HearingData` in a [hearing_detection_event](../hearing_detection_event/README.md), and creating one yourself to pass to `Emit` on a [hearing_emitter_component](../hearing_emitter_component/README.md).

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

explosion_sound_tag := class(tag){}

EmitExplosion(Emitter:hearing_emitter_component):void =
    Sound := hearing_data:
        Loudness := 90.0
        Position := Emitter.Entity.GetGlobalTransform().Translation
        SoundTags := array{explosion_sound_tag{}}
    Emitter.Emit(Sound)
```

`Loudness` cannot be omitted. Put the kind of sound in `SoundTags`, and listeners can narrow it down with a [hearing_filter](../hearing_filter/README.md), for example to explosions only.

## Behavior and notes
`Loudness` is the loudness at the source, in decibels. It is not a value that drops with distance, so check the distance to `Position` too if you want to ignore far sounds.

The type is experimental, so an island using it cannot be published.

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
| Field | Type | Description |
| --- | --- | --- |
| `Loudness` | `float` | Loudness at the source in decibels. Required. |
| `Position` | `(/Verse.org/SpatialMath:)vector3` | Where the sound came from. |
| `SoundTags` | `[]tag` | Tags describing the sound. |

## Related
- [hearing_emitter_component](../hearing_emitter_component/README.md)
- [hearing_detection_event](../hearing_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
