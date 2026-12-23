# float.IsFinite

> Summary: Returns `X` if `X` is finite. Fails if `X` is one of:` * `+Inf` * `-Inf` * `NaN`
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns `X` if `X` is finite.
# Fails if `X` is one of:`
# * `+Inf`
# * `-Inf`
# * `NaN`
(X:float).IsFinite<public>()<computes><decides><predicts>:float = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsFinite(...)` on a value of `float`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(1.5).IsFinite[] / NaN / infinity` → `1.500000 nan=fail inf=fail`

## Specification
```verse
(X:float).IsFinite<public>()<computes><predicts><decides>:float=
    return (X > -Inf) and (X < Inf)
```
- NaN fails because both comparisons are false. When it succeeds, X is returned as is (you can receive a value confirmed finite with `if (F := X.IsFinite[])`).

## Notes
- The same check as the failure condition of Ceil / Floor / Round / Int (`not IsFinite`). However, even if a value is finite, 2^63 or more causes a runtime error in Int and others (→ [Int](../Verse/Int.md)).

## Example
```verse
Finite(X:float)<computes><decides>:float = X.IsFinite[]
```
