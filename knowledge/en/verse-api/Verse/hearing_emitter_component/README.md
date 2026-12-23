# hearing_emitter_component

> Summary: Marks an entity as something that can be heard.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | Whether passive emission is active. When true, this emitter is discoverable by hearing detectors via its passive channel. Emit pulses are unaffected. |
| `PassiveEmissionLoudness` `@editable` | `var PassiveEmissionLoudness<public>:float` | Passive Loudness at the source, in decibels. |
| `PassiveEmissionSoundTags` `@editable` | `var PassiveEmissionSoundTags<public>:[]tag = external {}` | Passive emission Tags applied to this emitter's sound. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity this emitter attributes perceptions to. Override for dynamic attribution. Defaults to the emitter's o |
| [GetPassiveHearingData](GetPassiveHearingData.md) | Returns this emitter's passive hearing_data. |
| [Emit](Emit.md) | Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given Sens |

## Specification
- Editor record (other function pages on this page): the value of `GetPassiveHearingData`, `GetRepresentedEntity` is your own entity, `RegisterEmitter[]` fails the second time, `Instant` of `Emit`.

## Notes
- Experimental (`@experimental`) feature.
