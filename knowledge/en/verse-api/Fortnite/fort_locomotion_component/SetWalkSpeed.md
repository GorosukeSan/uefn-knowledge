# fort_locomotion_component.SetWalkSpeed

> Summary: fort_locomotion_component.SetWalkSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetWalkSpeed<native><public>(NewWalkSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetWalkSpeed(123.0) → read WalkSpeed back → restore` → `before=200.000000 afterSet=123.000000 restored=200.000000`
