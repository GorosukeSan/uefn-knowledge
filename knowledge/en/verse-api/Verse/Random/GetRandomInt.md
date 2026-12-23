# Random.GetRandomInt

> Summary: Returns a uniformly distributed, cryptographically-secure random `int` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Random`

## Declaration
```verse
# Returns a uniformly distributed, cryptographically-secure random `int` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomInt<native><public>(Low:int, High:int)<transacts>:int
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetRandomInt(0, 3) 2000 times → minimum and maximum, GetRandomInt(5, 1)` → `min=0 max=3 reversed=3`

## Example
```verse
using { /Verse.org/Random }
Dice()<transacts>:int = GetRandomInt(1, 6)
```
