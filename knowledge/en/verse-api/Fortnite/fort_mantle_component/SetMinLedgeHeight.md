# fort_mantle_component.SetMinLedgeHeight

> Summary: fort_mantle_component.SetMinLedgeHeight
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinLedgeHeight<native><public>(NewMinLedgeHeight:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_mantle_component.SetMinLedgeHeight(70.0) → read back MinLedgeHeight → restore` → `before=245.000000 afterSet=70.000000 restored=245.000000`
