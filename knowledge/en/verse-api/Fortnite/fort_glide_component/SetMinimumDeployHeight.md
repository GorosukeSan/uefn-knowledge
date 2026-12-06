# fort_glide_component.SetMinimumDeployHeight

> Summary: fort_glide_component.SetMinimumDeployHeight
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetMinimumDeployHeight(800.0) → read back MinimumDeployHeight → restore` → `before=576.000000 afterSet=800.000000 restored=576.000000`
