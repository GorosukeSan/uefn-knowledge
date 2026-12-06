# fort_skydive_component.SetDivingTerminalVelocity

> Summary: fort_skydive_component.SetDivingTerminalVelocity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetDivingTerminalVelocity<native><public>(NewDivingTerminalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetDivingTerminalVelocity(-5000.0) → read DivingTerminalVelocity back → restore` → `before=6000.000000 afterSet=0.000000 restored=6000.000000`
