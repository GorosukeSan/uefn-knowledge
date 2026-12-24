# Verse.Cos

> Summary: Returns the cosine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFinite[X]`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the cosine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Cos<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Cos(0), Cos(π)` → `1.000000 -1.000000`

## Specification
- The angle is in radians. From degrees, use `Deg * PiFloat / 180.0`. `PiFloat` is the constant of `/Verse.org/Verse` (3.141592653589793…).

## Example
```verse
# Point on the unit circle
CirclePoint(Radians:float)<reads>:tuple(float, float) = (Cos(Radians), Sin(Radians))
```
