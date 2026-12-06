# fort_skydive_component.SetDivingLateralFriction

> Summary: fort_skydive_component.SetDivingLateralFriction
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetDivingLateralFriction(0.3) → read DivingLateralFriction back → restore` → `before=1.500000 afterSet=0.300000 restored=1.500000`
