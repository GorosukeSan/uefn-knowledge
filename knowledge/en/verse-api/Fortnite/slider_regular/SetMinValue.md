# slider_regular.SetMinValue

> Summary: Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
SetMinValue<native><public>(InMinValue:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set the minimum to 2 when the value is 1` → `min=2.000000 value=1.000000`
