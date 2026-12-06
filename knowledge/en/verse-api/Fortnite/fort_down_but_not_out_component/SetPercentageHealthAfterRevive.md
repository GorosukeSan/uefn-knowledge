# fort_down_but_not_out_component.SetPercentageHealthAfterRevive

> Summary: fort_down_but_not_out_component.SetPercentageHealthAfterRevive
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component.SetPercentageHealthAfterRevive(0.5) → read back PercentageHealthAfterRevive → restore` → `before=30.000002 afterSet=0.500000 restored=30.000002`
