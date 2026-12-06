# Verse.Sinh

> Summary: Returns the hyperbolic sine of `X`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the hyperbolic sine of `X`.
Sinh<native><public>(X:float)<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Sinh(1)` → `1.175201`
