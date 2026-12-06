# fort_glide_component.SetMaxLateralSpeed

> Summary: fort_glide_component.SetMaxLateralSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetMaxLateralSpeed(1500.0) → read MaxLateralSpeed back → restore` → `before=1800.000000 afterSet=1500.000000 restored=1800.000000`
