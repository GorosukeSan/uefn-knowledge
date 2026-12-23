# Random.GetRandomFloat

> Summary: Returns a uniformly distributed, cryptographically-secure random `float` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
> Applies to: UEFN v44.10 | Module: `/Verse.org/Random`

## Declaration
```verse
# Returns a uniformly distributed, cryptographically-secure random `float` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomFloat<native><public>(Low:float, High:float)<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetRandomFloat(0.0, 1.0) 2000 times → minimum and maximum, and GetRandomFloat(1.0, 0.0)` → `min=0.000606 max=0.999903 reversed=0.137839`

## Example
```verse
using { /Verse.org/Random }
Jitter(Amount:float)<transacts>:float = GetRandomFloat(-Amount, Amount)
```
