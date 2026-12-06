# fort_down_but_not_out_component.SetMaxSpeed

> Summary: fort_down_but_not_out_component.SetMaxSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxSpeed<native><public>(NewMaxSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component.SetMaxSpeed(150.0) → read MaxSpeed back → restore` → `before=168.000000 afterSet=150.000000 restored=168.000000`
