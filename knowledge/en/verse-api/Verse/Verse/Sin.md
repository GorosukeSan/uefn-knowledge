# Verse.Sin

> Summary: Returns the sine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFinite[X]`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the sine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Sin<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Sin(π/2)` → `1.000000`

## Specification
- Comment in the declaration: NaN for non-finite input (Inf, NaN).
- The angle is in radians. From degrees, use `Deg * PiFloat / 180.0`. `PiFloat` is the constant of `/Verse.org/Verse` (3.141592653589793…).

## Notes
- `Sin(PiFloat)` never becomes exactly 0. When comparing with 0, use `IsAlmostZero` (→ [IsAlmostZero](../float/IsAlmostZero.md)).

## Example
```verse
SinDeg(Deg:float)<reads>:float = Sin(Deg * PiFloat / 180.0)
```
