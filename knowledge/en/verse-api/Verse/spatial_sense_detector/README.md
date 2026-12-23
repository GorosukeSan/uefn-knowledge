# spatial_sense_detector

> Summary: Paired with a `spatial_sense_emitter`, implement this interface on a `component` to mark it as a sense detector. Detects from a point at the entity's transform. A `mesh_component` can be added to the entity to define a detection volume. A detector detects a sense when either an emitter is inside a detector's volume or a detector is inside an emitter's volume. On detection, `OnSpatialChange` is invoked.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_emitter`, implement this interface on a `component` to mark it as a sense detector. Detects from a point at the entity's transform.
# A `mesh_component` can be added to the entity to define a detection volume.
# A detector detects a sense when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
# On detection, `OnSpatialChange` is invoked.
spatial_sense_detector<native><public> := interface:
    # The emitter type this detector pairs with.
    EmitterType<public>:castable_subtype(spatial_sense_emitter)

    # Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterDetector<final><public>()<transacts><decides>:cancelable = external {}

    # Fires on overlap changes between this detector and a paired emitter.
    OnSpatialChange<native_callable><protected>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EmitterType` | `EmitterType<public>:castable_subtype(spatial_sense_emitter)` | The emitter type this detector pairs with. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [RegisterDetector](RegisterDetector.md) | Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component |
| [OnSpatialChange](OnSpatialChange.md) | Fires on overlap changes between this detector and a paired emitter. |

## Notes
- Experimental (`@experimental`) feature.
