# Verse.ArSinh

> Summary: Returns the inverse hyperbolic sine of `X` if `IsFinite(X)`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse hyperbolic sine of `X` if `IsFinite(X)`.
ArSinh<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ArSinh(1)` → `0.881374`

## Example
```verse
# 符号を保ったまま大きな値を圧縮する
Compress(X:float)<reads>:float = ArSinh(X)
```
