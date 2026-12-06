# fort_skydive_component.SetFreeFallTerminalVelocity

> Summary: fort_skydive_component.SetFreeFallTerminalVelocity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetFreeFallTerminalVelocity<native><public>(NewFreeFallTerminalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetFreeFallTerminalVelocity(-4000.0) → read back FreeFallTerminalVelocity → restore` → `before=1200.000000 afterSet=0.000000 restored=1200.000000`
