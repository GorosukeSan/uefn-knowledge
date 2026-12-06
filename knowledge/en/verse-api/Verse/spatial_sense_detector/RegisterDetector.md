# spatial_sense_detector.RegisterDetector

> Summary: Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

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
