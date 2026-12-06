# fort_skydive_component.SetDivingMaxLateralSpeed

> Summary: fort_skydive_component.SetDivingMaxLateralSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetDivingMaxLateralSpeed<native><public>(NewDivingMaxLateralSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetDivingMaxLateralSpeed(1111.0) → read back DivingMaxLateralSpeed → restore` → `before=2400.000000 afterSet=1111.000000 restored=2400.000000`
