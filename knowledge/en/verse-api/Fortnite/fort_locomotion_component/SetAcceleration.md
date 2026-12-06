# fort_locomotion_component.SetAcceleration

> Summary: fort_locomotion_component.SetAcceleration
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAcceleration<native><public>(NewAcceleration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetAcceleration(1500.0) → read Acceleration back → restore` → `before=700.000000 afterSet=1500.000000 restored=700.000000`
