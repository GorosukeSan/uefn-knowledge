# hearing_emitter_component

> Summary: Component that makes an entity audible. It can emit both a lasting sound and one-shot sounds.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Add it to an entity you want a [hearing_detector_component](../hearing_detector_component/README.md) to notice. There are two ways to emit; choose by the kind of sound.

- **A lasting sound**: keep `PassiveEmissionEnabled` true. Use it for things heard the whole time you are near, such as an engine
- **A one-shot sound**: call [Emit](Emit.md). Use it for things noticed at one moment, such as footsteps or explosions

## How to use it
`PassiveEmissionEnabled` starts as false and cannot be changed in the editor. To use the lasting sound, set it to true from Verse after adding the component.

Set the loudness of the lasting sound with `PassiveEmissionLoudness` and its kind with `PassiveEmissionSoundTags`. With tags, the listener's filter can narrow things down, for example to explosions only. `PassiveEmissionLoudness` has no default, so always pass it when you create the component in Verse.

Pass a [hearing_data](../hearing_data/README.md) with a loudness and a position to `Emit`. It is delivered even when `PassiveEmissionEnabled` is false, so an entity can stay silent and make a sound only when needed.

## Behavior and notes
On v44.00, calling `Emit` with a `Loudness` of 80 from inside the detection box delivered one `Instant` event. `Instant` is a start only; no `Inactive` follows. Do not make the receiver wait for an end.

To treat the sound of a held tool as its holder's, override [GetRepresentedEntity](GetRepresentedEntity.md).

This component is experimental, so an island that uses it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be heard.
hearing_emitter_component<native><public> := class<final_super>(component, spatial_sense_emitter):
    # Whether passive emission is active.
    # When true, this emitter is discoverable by hearing detectors via its passive channel.
    # Emit pulses are unaffected.
    var PassiveEmissionEnabled<public>:logic = external {}

    @editable
    # Passive Loudness at the source, in decibels.
    var PassiveEmissionLoudness<public>:float

    @editable
    # Passive emission Tags applied to this emitter's sound.
    var PassiveEmissionSoundTags<public>:[]tag = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the entity this emitter attributes perceptions to.
    # Override for dynamic attribution.
    # Defaults to the emitter's own entity.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    # Returns this emitter's passive hearing_data.
    GetPassiveHearingData<public>()<transacts>:hearing_data = external {}

    # Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData.
    # Fires regardless of PassiveEmissionEnabled.
    Emit<public>(SenseData:hearing_data):void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description |
| --- | --- | --- |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | Whether the lasting sound is on. Does not affect `Emit`. |
| `PassiveEmissionLoudness` `@editable` | `var PassiveEmissionLoudness<public>:float` | Loudness of the lasting sound, in decibels. |
| `PassiveEmissionSoundTags` `@editable` | `var PassiveEmissionSoundTags<public>:[]tag = external {}` | Tags on the lasting sound. |

## Functions
| Function | Description |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) | Called at the start. |
| [OnEndSimulation](OnEndSimulation.md) | Called at the end. |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity the sound is attributed to. Can be overridden. |
| [GetPassiveHearingData](GetPassiveHearingData.md) | Returns the current `hearing_data` of the lasting sound. |
| [Emit](Emit.md) | Delivers a one-shot sound to overlapping detectors. |

## Related
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
