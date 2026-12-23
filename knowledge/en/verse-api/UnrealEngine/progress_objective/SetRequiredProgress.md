# progress_objective.SetRequiredProgress

> Summary: Sets the target progress; a negative or NaN value becomes `0`. Lowering it below `Progress` re-clamps `Progress` to the new target and fires `ProgressEvent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Sets the target progress; a negative or NaN value becomes `0`.
# Lowering it below `Progress` re-clamps `Progress` to the new target and fires `ProgressEvent`.
SetRequiredProgress<native><final><public>(InRequiredProgress:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Activate and SetRequiredProgress(4) while progress stays at 4` → `required=4.000000 progress=4.000000 stateAfterLoweringTo4=Complete text=[4 / 4]`
- Partially verified (v44.00, in the editor): `Set Progress to 2, then lower RequiredProgress to 1 → then to -5` → `required=1.000000 progressAfterLower=1.000000 negRequired=0.000000`

## Notes
- If you call SetRequiredProgress(4) when the progress is 4, State becomes Complete immediately.

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

SetGoal(O:progress_objective)<transacts>:void =
    O.SetRequiredProgress(10.0)
```
