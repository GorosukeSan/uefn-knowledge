# fort_crouch_component.SetCrouchRunSpeed

> Summary: fort_crouch_component.SetCrouchRunSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetCrouchRunSpeed<native><public>(NewCrouchRunSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_crouch_component.SetCrouchRunSpeed(333.0) → read CrouchRunSpeed back → restore` → `before=250.000000 afterSet=333.000000 restored=250.000000`
