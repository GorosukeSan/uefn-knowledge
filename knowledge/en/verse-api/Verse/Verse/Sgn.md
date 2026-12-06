# Verse.Sgn

> Summary: Returns the sign of `Val`: * `1` if `Val > 0` * `0` if `Val = 0` * `-1` if `Val < 0`
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the sign of `Val`:
# * `1` if `Val > 0`
# * `0` if `Val = 0`
# * `-1` if `Val < 0`
Sgn<public>(Val:int)<computes>:int = external {}

# Returns the sign of `Val`:
# * `1.0` if `Val > 0.0`
# * `0.0` if `Val = 0.0`
# * `-1.0` if `Val < 0.0`
# * `NaN` if `Val = NaN`
Sgn<public>(Val:float)<computes>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Sgn(-5), Sgn(0), Sgn(2.5), Sgn(-0.0)` → `-1 0 1.000000 0.000000`

## Specification
- Both are `<computes>`.
