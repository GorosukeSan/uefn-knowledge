# fort_glide_component.SetTerminalVelocity

> Summary: fort_glide_component.SetTerminalVelocity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTerminalVelocity<native><public>(NewTerminalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetTerminalVelocity(-700.0) → read TerminalVelocity back → restore` → `before=500.000000 afterSet=0.000000 restored=500.000000`
