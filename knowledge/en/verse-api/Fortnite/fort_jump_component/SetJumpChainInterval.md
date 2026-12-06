# fort_jump_component.SetJumpChainInterval

> Summary: fort_jump_component.SetJumpChainInterval
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_jump_component.SetJumpChainInterval(0.7) → read back JumpChainInterval → restore` → `before=1.000000 afterSet=0.700000 restored=1.000000`
