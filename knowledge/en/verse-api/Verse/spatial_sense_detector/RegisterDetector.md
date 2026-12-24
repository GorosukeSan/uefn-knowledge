# spatial_sense_detector.RegisterDetector

> Summary: Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## Declaration
```verse
# Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
RegisterDetector<final><public>()<transacts><decides>:cancelable = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `RegisterDetector[] with a hearing detector attached in the scene → Cancel the returned cancelable and again` → `afterAdd=ok afterCancelOwn=ok`

## Specification
- In the editor: `RegisterDetector[]` succeeds on a hearing detector attached to the scene, and registering again after doing `Cancel` on the returned `cancelable` also succeeds (`afterAdd=ok afterCancelOwn=ok`).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Enroll(Detector:spatial_sense_detector)<transacts>:?cancelable =
    # Fails for implementations that are not components or for an already registered detector
    if (Registration := Detector.RegisterDetector[]):
        option{Registration}
    else:
        false
```
