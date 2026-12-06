# fort_sprint_component.SetSprintAcceleration

> Summary: fort_sprint_component.SetSprintAcceleration
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintAcceleration<native><public>(NewAcceleration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetSprintAcceleration(999.0) → read SprintAcceleration back → restore` → `before=700.000000 afterSet=999.000000 restored=700.000000`
