# Verse.ArcTan

> Summary: Returns the inverse tangent (arctangent) of `X` as a value in radians such that:`-PiFloat/2.0 <= ArcTan(x) <= PiFloat/2.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse tangent (arctangent) of `X` as a value in radians such that:`-PiFloat/2.0 <= ArcTan(x) <= PiFloat/2.0`.
ArcTan<native><public>(X:float)<reads><predicts>:float

@vm_no_effect_token
@rtfm_always_open
# Returns the angle in radians at the origin between a ray pointing to `(X, Y)` and the positive `X` axis such that `-PiFloat < ArcTan(Y, X) <= PiFloat`.
# Returns `0.0` if `X=0.0 and Y=0.0`.
ArcTan<native><public>(Y:float, X:float)<reads><predicts>:float
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ArcTan(1), ArcTan(1, -1)` → `0.785398 two=2.356194`

## Specification
- `FMath::Atan2` returns 0 if `X == 0 && Y == 0`, and otherwise C's `atan2`.
- Because `Extensionalize` normalizes -0.0 to +0.0, `ArcTan(-0.0, -1.0)` becomes **π**, not -π as in C's `atan2`. The range is `-π < result <= π`, as in the declaration comment.

## Notes
- The argument order is `ArcTan(Y, X)` (the same as C's `atan2`). Writing `ArcTan(X, Y)` makes the angle off by 90°.
- The /Verse.org coordinates are left-handed (Forward / Left / Up). When getting a direction on a plane, the rotation direction changes depending on which 2 axes you pass as X and Y.

## Example
```verse
Angle(Y:float, X:float)<reads>:float = ArcTan(Y, X) * 180.0 / PiFloat   # 度
```
