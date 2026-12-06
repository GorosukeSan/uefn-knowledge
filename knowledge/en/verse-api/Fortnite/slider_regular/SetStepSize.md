# slider_regular.SetStepSize

> Summary: Sets the amount to adjust the value by, when using a controller or keyboard.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the amount to adjust the value by, when using a controller or keyboard.
SetStepSize<native><public>(InValue:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetValue(3.3) with step 2 / step -1` → `step=2.000000 value3.3=3.300000 negStep=0.000000`
