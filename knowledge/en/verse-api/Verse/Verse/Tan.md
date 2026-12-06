# Verse.Tan

> Summary: Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFinite[X]`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Tan<native><public>(X:float)<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Tan(π/4)` → `1.000000`

## Specification
- The angle is in radians. From degrees, use `Deg * PiFloat / 180.0`. `PiFloat` is the constant of `/Verse.org/Verse` (3.141592653589793…).

## Notes
- Since π/2 cannot be represented exactly as a float, `Tan(PiFloat / 2.0)` gives about 1.6e16, not Inf.
