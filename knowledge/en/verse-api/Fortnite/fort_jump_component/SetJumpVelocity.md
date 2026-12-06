# fort_jump_component.SetJumpVelocity

> Summary: fort_jump_component.SetJumpVelocity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJumpVelocity<native><public>(NewJumpVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_jump_component.SetJumpVelocity(1234.0) → read back JumpVelocity → restore` → `before=550.000000 afterSet=1234.000000 restored=550.000000`
