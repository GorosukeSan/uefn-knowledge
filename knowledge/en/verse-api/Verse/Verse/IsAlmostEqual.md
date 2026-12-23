# Verse.IsAlmostEqual

> Summary: Succeeds if `Val1` and `Val2` are within `AbsoluteTolerance` of each other.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Succeeds if `Val1` and `Val2` are within `AbsoluteTolerance` of each other.
IsAlmostEqual<public>(Val1:float, Val2:float, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(1.0, 1.005) / (1.0, 1.1) with a tolerance of 0.01` → `ok fail`

## Specification
```verse
IsAlmostEqual<public>(Val1:float, Val2:float, AbsoluteTolerance:float)<decides><computes><predicts>:void=
    Abs(Val1 - Val2) <= AbsoluteTolerance
```
- There is no default tolerance (pass it every time). A negative tolerance always fails. A tolerance of 0 is the same as "exactly equal". A tolerance of Inf succeeds for everything except NaN.
- Between large values, the difference easily exceeds the tolerance (`1.0e10` and `1.0e10 + 1.0` fail at 0.01). Choose the tolerance to match the magnitude of the values.

## Notes
- A value on the exact boundary falls outside if the decimal number you wrote cannot be represented in float (`1.0` and `1.01` fail at 0.01). Leave some margin in the tolerance.
- `Inf` are not considered equal to each other (with `=`, `Inf = Inf` holds).

## Example
```verse
Near(A:float, B:float)<computes><decides>:void = IsAlmostEqual[A, B, 0.001]
```
