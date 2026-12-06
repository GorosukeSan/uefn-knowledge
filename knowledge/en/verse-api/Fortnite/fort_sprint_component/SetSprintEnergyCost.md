# fort_sprint_component.SetSprintEnergyCost

> Summary: fort_sprint_component.SetSprintEnergyCost
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintEnergyCost<native><public>(NewSprintEnergyCost:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetSprintEnergyCost(3.0) → read back SprintEnergyCost → restore` → `before=15.000000 afterSet=3.000000 restored=15.000000`
