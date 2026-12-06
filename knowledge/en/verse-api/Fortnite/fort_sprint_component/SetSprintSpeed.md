# fort_sprint_component.SetSprintSpeed

> Summary: fort_sprint_component.SetSprintSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintSpeed<native><public>(NewSprintSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetSprintSpeed(777.0) → read back SprintSpeed → restore` → `before=770.000000 afterSet=777.000000 restored=770.000000`
