# fort_locomotion_component.SetSidewaysSpeedModifier

> Summary: fort_locomotion_component.SetSidewaysSpeedModifier
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetSidewaysSpeedModifier(0.6) → read back SidewaysSpeedModifier → restore` → `before=0.800000 afterSet=0.600000 restored=0.800000`
