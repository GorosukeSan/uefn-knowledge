# Verse.ArSinh

> Summary: Returns the inverse hyperbolic sine of `X` if `IsFinite(X)`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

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
- v44.00: `ArSinh(1)` → `0.881374`

## Example
```verse
# Compress large values while keeping the sign
Compress(X:float)<reads>:float = ArSinh(X)
```
