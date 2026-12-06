# fort_boosted_jump_component.SetHorizontalVelocity

> Summary: fort_boosted_jump_component.SetHorizontalVelocity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetHorizontalVelocity<native><public>(NewHorizontalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_boosted_jump_component.SetHorizontalVelocity(900.0) → read back HorizontalVelocity → restore` → `before=1024.000000 afterSet=900.000000 restored=1024.000000`
