# fort_mantle_component.SetMinLedgeHeightInWater

> Summary: fort_mantle_component.SetMinLedgeHeightInWater
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_mantle_component.SetMinLedgeHeightInWater(40.0) → read MinLedgeHeightInWater back → restore` → `before=140.000000 afterSet=40.000000 restored=140.000000`
