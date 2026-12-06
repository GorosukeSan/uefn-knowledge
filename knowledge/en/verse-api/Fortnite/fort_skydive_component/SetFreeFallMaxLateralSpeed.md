# fort_skydive_component.SetFreeFallMaxLateralSpeed

> Summary: fort_skydive_component.SetFreeFallMaxLateralSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetFreeFallMaxLateralSpeed<native><public>(NewFreeFallMaxLateralSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetFreeFallMaxLateralSpeed(900.0) → read FreeFallMaxLateralSpeed back → restore` → `before=1200.000000 afterSet=900.000000 restored=1200.000000`
