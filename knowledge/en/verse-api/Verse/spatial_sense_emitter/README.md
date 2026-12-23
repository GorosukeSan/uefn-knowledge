# spatial_sense_emitter

> Summary: Paired with a `spatial_sense_detector`, implement this interface on a `component` to mark it as a sense emitter. Emits as a point at the entity's transform. A `mesh_component` can be added to the entity to define an emission volume. An emitter is detected when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_detector`, implement this interface on a `component` to mark it as a sense emitter.
# Emits as a point at the entity's transform. A `mesh_component` can be added to the entity to define an emission volume.
# An emitter is detected when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
spatial_sense_emitter<native><public> := interface:
    # Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterEmitter<final><public>()<transacts><decides>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [RegisterEmitter](RegisterEmitter.md) | Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `compo |

## Notes
- Experimental (`@experimental`) feature.
