# spatial_sense_emitter.RegisterEmitter

> Summary: Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
RegisterEmitter<final><public>()<transacts><decides>:cancelable = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RegisterEmitter[] with a component's emitter → again → again after Cancel` → `first=ok again=fail afterCancel=ok`
- Partially verified (v44.00, in the editor): `RegisterEmitter[] with a class that is not a component / a component not added to an entity` → `plainClass=fail notAdded=fail`

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Enroll(Emitter:spatial_sense_emitter)<transacts>:?cancelable =
    if (Registration := Emitter.RegisterEmitter[]):
        option{Registration}
    else:
        false
```
