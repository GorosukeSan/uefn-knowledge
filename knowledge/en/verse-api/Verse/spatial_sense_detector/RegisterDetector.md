# spatial_sense_detector.RegisterDetector

> Summary: Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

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
- Partially verified (v44.00, in the editor): `RegisterDetector[] with a hearing detector attached in the scene → Cancel the returned cancelable and again` → `afterAdd=ok afterCancelOwn=ok`

## Specification
- In the editor: `RegisterDetector[]` succeeds on a hearing detector attached to the scene, and registering again after doing `Cancel` on the returned `cancelable` also succeeds (`afterAdd=ok afterCancelOwn=ok`).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Enroll(Detector:spatial_sense_detector)<transacts>:?cancelable =
    # component でない実装や登録済みの detector では失敗する
    if (Registration := Detector.RegisterDetector[]):
        option{Registration}
    else:
        false
```
