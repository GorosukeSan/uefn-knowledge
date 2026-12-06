# fort_boosted_jump_component.SetVerticalVelocity

> Summary: fort_boosted_jump_component.SetVerticalVelocity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_boosted_jump_component.SetVerticalVelocity(2000.0) → read VerticalVelocity back → restore` → `before=80.000000 afterSet=2000.000000 restored=80.000000`
