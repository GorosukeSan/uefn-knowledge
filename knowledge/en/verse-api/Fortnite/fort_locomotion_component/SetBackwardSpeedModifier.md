# fort_locomotion_component.SetBackwardSpeedModifier

> Summary: fort_locomotion_component.SetBackwardSpeedModifier
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetBackwardSpeedModifier(0.4) → read BackwardSpeedModifier back → restore` → `before=0.650000 afterSet=0.400000 restored=0.650000`
