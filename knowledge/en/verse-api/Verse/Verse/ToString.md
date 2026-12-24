# Verse.ToString

> Summary: Turns a number or character into a string. Writing `"{Value}"` gives the same result.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Inside a sentence, `"{Value}"` is shorter. Use `ToString` when you want just the value as a string, for example to turn an array of numbers into an array of strings.

A `float` always has six decimals: `1.5` becomes `1.500000`. To show fewer, split it into the whole part and the decimals yourself.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Shows a value of 0 or more with one decimal: 12.34 becomes "12.3"
FormatOneDecimal(Value:float)<transacts><decides>:string =
    Tenths := Round[Value * 10.0]
    Whole := Floor(Tenths / 10)
    Fraction := Mod[Tenths, 10]
    "{Whole}.{Fraction}"
```

## Behavior and notes
- Large values show every digit, as in `100000000000000000000.000000`. `NaN` and `Inf` appear as `NaN` and `Inf` (v44.00).
- Two values that print the same may still differ, because anything past the sixth decimal is hidden.
- When you pass a number as an argument of a `message`, it is formatted for the player's language, with separators and so on ([Localize](Localize.md)).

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

## Related
- [Join](Join.md)
- [How to build `<localizes>` messages and their constraints](../../../uefn/01_VerseLanguage/LocalizedMessages.md)
