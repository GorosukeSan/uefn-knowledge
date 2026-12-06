# fort_locomotion_component.SetAirControl

> Summary: fort_locomotion_component.SetAirControl
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAirControl<native><public>(NewAirControl:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetAirControl(0.5) → read back AirControl → restore` → `before=0.950000 afterSet=0.500000 restored=0.950000`
