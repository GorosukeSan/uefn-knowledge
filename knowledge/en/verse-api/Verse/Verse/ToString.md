# Verse.ToString

> Summary: Makes a `string` representation of `Val`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes a `string` representation of `Val`.
ToString<native><public>(Val:float)<reads><predicts>:string

# Makes a printable `string` representation of `Val`.
ToString<native><public>(Val:int)<computes><predicts>:string

# Returns `String` without modification.
ToString<public>(String:string)<computes><predicts>:string = external {}

# Makes a `string` from `Character`.
ToString<native><public>(Character:char)<computes><predicts>:string
```

- Overloads: 4

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ToString(1.5), (0.1), (-3), (1.0e20), NaN, infinity` → `f=1.500000 f2=0.100000 i=-3 big=100000000000000000000.000000 nan=NaN inf=Inf`

## Specification
  - NaN → `NaN`, +Inf → `Inf`, -Inf → `-Inf`.
  - Large values are not shown in exponent notation; all digits are shown (`1.0e20` → `100000000000000000000.000000`; the maximum float is 309 digits).
  - Digits from the 7th decimal place are rounded (`0.0000005` → `0.000000`, `0.0000015` → `0.000002`). The binary value is rounded as is, so the direction for values that look like .5 in decimal is not consistent.
  - -0.0 is `0.000000` (as a Verse value, there is no distinction between -0.0 and 0.0). A small negative value becomes `-0.000000` (`-0.0000001`).
- int version: equivalent to `Printf("%lld")`. `<computes>`.

## Notes
- When using it for display, format the digits yourself (for example, turn `Round[X * 100.0]` into an int before making it a string). Since it is fixed at 6 digits, extra 0s are added, as with `1.500000`.
- Even if the display is the same, the values are not necessarily the same (`0.1 + 0.2` is shown as `0.300000` but is not equal to 0.3).

## Example
```verse
IntStr(I:int)<computes>:string = ToString(I)
FloatStr(F:float)<reads>:string = ToString(F)
Percent(Part:float, Whole:float)<reads>:string =
    if (Whole <> 0.0, P := Round[Part / Whole * 100.0]) then "{P}%" else "-"
```
