# fort_down_but_not_out_component.SetTimeToRevive

> Summary: fort_down_but_not_out_component.SetTimeToRevive
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTimeToRevive<native><public>(NewTimeToRevive:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component.SetTimeToRevive(7.0) → read back TimeToRevive → restore` → `before=10.000000 afterSet=7.000000 restored=10.000000`
