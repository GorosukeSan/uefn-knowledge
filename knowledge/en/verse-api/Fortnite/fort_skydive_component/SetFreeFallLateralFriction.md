# fort_skydive_component.SetFreeFallLateralFriction

> Summary: fort_skydive_component.SetFreeFallLateralFriction
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetFreeFallLateralFriction(0.2) → read back FreeFallLateralFriction → restore` → `before=0.800000 afterSet=0.200000 restored=0.800000`
