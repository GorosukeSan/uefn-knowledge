# editable_curve.Evaluate

> Summary: Evaluates this float curve at the specified time and returns the result as a float
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Curves`

## Declaration
```verse
# Evaluates this float curve at the specified time and returns the result as a float
Evaluate<native><public>(Time:float):float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Evaluate the default editable_curve{} at 0 / 0.5 / 1 / -1` → `default: t0=0.000000 t0.5=0.000000 t1=0.000000 t-1=0.000000`

## Notes
- The default editable_curve returns 0 at any time (including -1).

## Example
```verse
using { /UnrealEngine.com/Temporary/Curves }

Sample(Curve:editable_curve, Time:float):float =
    # The value of the curve at this time
    Curve.Evaluate(Time)
```
