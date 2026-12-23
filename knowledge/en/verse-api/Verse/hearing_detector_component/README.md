# hearing_detector_component

> Summary: Marks an entity as something that can hear.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can hear.
hearing_detector_component<native><public> := class<final_super>(component, spatial_sense_detector):
    # The emitter type this detector pairs with.
    EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    OnBeginSimulation<override>():void = external {}

    # Subscribes Receiver to hearing events.
    # When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver.
    # Cancel the returned cancelable to unsubscribe.
    Subscribe<public>(Receiver:entity, Filter:hearing_filter)<transacts>:cancelable = external {}

    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EmitterType` | `EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}` | The emitter type this detector pairs with. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnSimulate](OnSimulate.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [Subscribe](Subscribe.md) | Subscribes Receiver to hearing events. When a `hearing_detection_event` from this detector passes Filter, it is sent dow |
| [OnSpatialChange](OnSpatialChange.md) |  |

## Specification
- Editor record (other function pages on this page): `RegisterDetector[]` succeeds both before and after attaching, `OnSpatialChange` reports `Active` several times and finally `Inactive`, behavior after `RemoveFromEntity`.

## Notes
- Experimental (`@experimental`) feature.
