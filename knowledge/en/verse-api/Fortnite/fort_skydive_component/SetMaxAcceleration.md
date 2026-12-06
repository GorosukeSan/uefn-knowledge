# fort_skydive_component.SetMaxAcceleration

> Summary: fort_skydive_component.SetMaxAcceleration
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxAcceleration<native><public>(NewMaxAcceleration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetMaxAcceleration(321.0) → read MaxAcceleration back → restore` → `before=4096.000000 afterSet=321.000000 restored=4096.000000`
