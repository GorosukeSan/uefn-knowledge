# fort_locomotion_component.SetRunSpeed

> Summary: fort_locomotion_component.SetRunSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetRunSpeed<native><public>(NewRunSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetRunSpeed(345.0) → read RunSpeed back → restore` → `before=550.000000 afterSet=345.000000 restored=550.000000`
