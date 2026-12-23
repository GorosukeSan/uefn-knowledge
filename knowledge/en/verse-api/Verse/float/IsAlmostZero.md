# float.IsAlmostZero

> Summary: Succeeds if `Val` is within `AbsoluteTolerance` of `0.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Succeeds if `Val` is within `AbsoluteTolerance` of `0.0`.
(Val:float).IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsAlmostZero(...)` on a value of `float`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `0.001 / 0.1 / 0.01 with tolerance 0.01` → `ok fail edge=ok`

## Specification
```verse
(Val:float).IsAlmostZero<public>(AbsoluteTolerance:float)<decides><computes><predicts>:void=
    Abs(Val) <= AbsoluteTolerance
```
- A negative tolerance always fails. `Inf.IsAlmostZero[Inf]` succeeds (Inf <= Inf).

## Example
```verse
ZeroCheck(X:float)<computes><decides>:void = X.IsAlmostZero[1.0e-6]
```
