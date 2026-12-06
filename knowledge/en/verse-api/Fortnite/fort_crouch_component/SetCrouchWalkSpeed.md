# fort_crouch_component.SetCrouchWalkSpeed

> Summary: fort_crouch_component.SetCrouchWalkSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetCrouchWalkSpeed<native><public>(NewCrouchWalkSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_crouch_component.SetCrouchWalkSpeed(111.0) → read back CrouchWalkSpeed → restore` → `before=200.000000 afterSet=111.000000 restored=200.000000`
