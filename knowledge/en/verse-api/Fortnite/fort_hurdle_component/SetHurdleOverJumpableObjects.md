# fort_hurdle_component.SetHurdleOverJumpableObjects

> Summary: fort_hurdle_component.SetHurdleOverJumpableObjects
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetHurdleOverJumpableObjects<native><public>(NewHurdleOverJumpableObjects:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_hurdle_component.SetHurdleOverJumpableObjects(true) → read back HurdleOverJumpableObjects → restore` → `before=f afterSet=t restored=f`
