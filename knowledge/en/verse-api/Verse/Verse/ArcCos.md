# Verse.ArcCos

> Summary: Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
ArcCos<native><public>(X:float)<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ArcCos(1), ArcCos(-1)` → `0.000000 3.141593`

## Specification
- NaN makes both comparisons false, so it is treated as 1.0 and becomes `ArcCos(NaN) = 0`.

## Notes
- When computing an angle from a dot product (`ArcCos(Dot(A, B))`), it does not become NaN even if rounding error makes it 1.0000000000000002 (it is clamped). However, it is safer to put `Clamp` in between to prepare for future changes.
- NaN turns into 0.
