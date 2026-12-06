# fort_glide_component.SetLateralFriction

> Summary: fort_glide_component.SetLateralFriction
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetLateralFriction<native><public>(NewLateralFriction:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetLateralFriction(0.25) → read back LateralFriction → restore` → `before=1.200000 afterSet=0.250000 restored=1.200000`
