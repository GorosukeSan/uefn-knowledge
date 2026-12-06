# fort_crouch_component.SetCrouchJogSpeed

> Summary: fort_crouch_component.SetCrouchJogSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetCrouchJogSpeed<native><public>(NewCrouchJogSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_crouch_component.SetCrouchJogSpeed(222.0) → read back CrouchJogSpeed → restore` → `before=225.000000 afterSet=222.000000 restored=225.000000`
