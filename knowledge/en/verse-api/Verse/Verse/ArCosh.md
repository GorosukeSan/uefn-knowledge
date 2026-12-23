# Verse.ArCosh

> Summary: Returns the inverse hyperbolic cosine of `X` if `1.0 <= X`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse hyperbolic cosine of `X` if `1.0 <= X`.
ArCosh<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ArCosh(2), ArCosh(0.5)` → `1.316958 under=NaN`

## Example
```verse
SafeArCosh(X:float)<reads>:float = ArCosh(Max(X, 1.0))
```
