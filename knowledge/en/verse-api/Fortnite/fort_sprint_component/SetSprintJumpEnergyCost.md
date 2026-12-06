# fort_sprint_component.SetSprintJumpEnergyCost

> Summary: fort_sprint_component.SetSprintJumpEnergyCost
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintJumpEnergyCost<native><public>(NewSprintJumpEnergyCost:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetSprintJumpEnergyCost(4.0) → read SprintJumpEnergyCost back → restore` → `before=20.000000 afterSet=4.000000 restored=20.000000`
