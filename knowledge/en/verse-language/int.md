# int

> Summary: `int` is the integer type. Literals are limited to int64, but results do not wrap beyond it. Such values cause a runtime error when formatted or passed to some standard functions.
> Applies to: UEFN v44.10

## Syntax
```verse
42    -5    0xFF       # hex uses a lower-case 0x
```

## Rules
### Literals
- `0XFF`, `0b101` and `1_000` are V3101 (as of v44.10).
- Literals outside int64 (`9223372036854775808`, `0xFFFFFFFFFFFFFFFF`) are V3555. `-9223372036854775808` is valid.
- `X:int = 1.0` or `1e3` is V3510.

### Large values
- On VerseVM, `+ - *` stay exact beyond int64, including calculations that exceed it midway. On BPVM an int has 64 bits, and overflow is a runtime error at that point ([Pitfalls in comparison, numbers and strings](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md), section 4).
- These fail with a runtime error outside int64 (`Value exceeds the range of a 64 bit integer.`): formatting, `Mod` / `Quotient` / `Clamp`. Even inside `if` it stops rather than fails.
- As an array index a large value fails; it works as a map key.
- Beyond about a million bits the process crashes (in a Verse runtime outside UEFN).

### Operations
- `+ - *`, unary `-`, `Abs` and comparisons work in `<computes>`, as do `ToString(int)` and `"{X}"`.
- Bit operations are functions: `BitAnd` `BitOr` `BitXor` `BitNot`, `BitShiftLeft[]` `BitShiftRight[]` (failable; right shift is arithmetic).
- For division see [rational](rational.md), for mixing with float see [arithmetic](arithmetic.md).

## Observed behaviour
- v44.00 (VerseVM): int64 max + 1 does not wrap; formatting it stops the session with a runtime error, and so does passing it to `Mod`.
- v44.10: `Mod[-7, 3]` = 2, `Quotient[-7, 3]` = -3, `Mod[1, 0]` fails.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

int_demo_device := class(creative_device):
    # Check the int64 range before formatting
    SafeText(X:int)<computes>:string =
        if (X >= -9223372036854775807 - 1, X <= 9223372036854775807):
            "{X}"
        else:
            "out of range"

    OnBegin<override>()<suspends>:void =
        Big := 9223372036854775807 + 1
        Print(SafeText(Big))
```

## Common mistakes
- Expecting 64-bit wraparound.
- Formatting a value that may grow large without checking its range.

## Related
[float](float.md) / [arithmetic](arithmetic.md) / [rational](rational.md) / [comparison](comparison.md) / [failure](failure.md)
