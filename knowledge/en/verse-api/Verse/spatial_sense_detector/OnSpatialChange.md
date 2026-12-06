# spatial_sense_detector.OnSpatialChange

> Summary: Fires on overlap changes between this detector and a paired emitter.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Fires on overlap changes between this detector and a paired emitter.
OnSpatialChange<native_callable><protected>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With a detector that overrides OnSpatialChange, place the emitter → RemoveFromEntity` → `onSpatialChange=[Active,Active,Active,Active,Active,Active,Active,Inactive]`
