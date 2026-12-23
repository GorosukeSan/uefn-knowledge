# progress_objective.SetProgress

> Summary: Sets current progress, clamped to `[0, RequiredProgress]`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Sets current progress, clamped to `[0, RequiredProgress]`.
SetProgress<native><final><public>(InProgress:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetProgress 5 before Activate and 10, 15, -1 after Activate, and read Progress and State` → `inactive set5: state=Inactive | activate=ok set10: state=Complete | set15: progress=10.000000 | set-1: progress=0.000000 state=Active`
- Partially verified (v44.00, in the editor): `Another required amount and way to observe: with RequiredProgress 3, set 100 / -100 / 2.9999 / 3.0 before and after Activate, and also read the GetProgress text (X / Y) and State` → `inactive set100: progress=3.000000 required=3.000000 state=Complete text=[3 / 3] | activate=ok: progress=3.000000 required=3.000000 state=Complete text=[3 / 3] | set100: progress=3.000000 required=3.000000 state=Complete text=[3 / 3] | set-100: progress=0.000000 required=3.000000 state=Active text=[0 / 3] | set2.9999: progress=2.999900 required=3.000000 state=Active text=[2.9999 / 3] | set3.0: progress=3.000000 required=3.000000 state=Complete text=[3 / 3]`
- Partially verified (v44.00, in the editor): `A different path: whether Progress is rounded when SetRequiredProgress is made smaller than the current progress. When the required amount is negative. SetProgress(NaN)` → `required 10->5 with progress 8: progress=5.000000 required=5.000000 state=Complete text=[5 / 5] | required -3: progress=0.000000 required=0.000000 state=Complete text=[0 / 0] | NaN after progress 5 (required 10): progress=10.000000 required=10.000000 state=Complete text=[10 / 10]`
- Partially verified (v44.00, in the editor): `SetProgress(1) / (5) / (-2) on an objective with RequiredProgress 3` → `p1=1.000000 over=3.000000 neg=0.000000 progressText=0 / 3`

## Notes
- Out-of-range values are clamped (15 → 10, -1 → 0). Setting -1 from Complete returns State to Active.
- Even before Activate, setting at least the required amount makes State Complete.

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Advance(O:progress_objective)<transacts>:void =
    O.SetRequiredProgress(10.0)
    # 必要量に届くと完了する
    O.SetProgress(3.0)
```
