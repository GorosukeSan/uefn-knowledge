# fort_glide_component.SetAutoDeployHeight

> Summary: fort_glide_component.SetAutoDeployHeight
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAutoDeployHeight<native><public>(NewAutoDeployHeight:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetAutoDeployHeight(1200.0) → read back AutoDeployHeight → restore` → `before=3500.000000 afterSet=1200.000000 restored=3500.000000`
