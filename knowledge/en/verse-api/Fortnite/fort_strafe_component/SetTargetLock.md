# fort_strafe_component.SetTargetLock

> Summary: fort_strafe_component.SetTargetLock
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTargetLock<native><public>(NewTargetLock:?entity)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTargetLock(option{T}) → TargetLock → SetTargetLock(false)` → `afterSet=set afterClear=none`
