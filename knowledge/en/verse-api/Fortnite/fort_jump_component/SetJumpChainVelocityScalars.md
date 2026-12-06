# fort_jump_component.SetJumpChainVelocityScalars

> Summary: fort_jump_component.SetJumpChainVelocityScalars
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_jump_component.SetJumpChainVelocityScalars(array{1.0, 1.5}) → read JumpChainVelocityScalars back → restore` → `before=[1.000000,1.000000,0.750000,0.500000,0.250000] afterSet=[1.000000,1.500000] restored=[1.000000,1.000000,0.750000,0.500000,0.250000]`
