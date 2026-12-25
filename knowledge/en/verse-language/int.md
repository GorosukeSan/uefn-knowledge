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
- `X:int = 1.0` or `X:int = 1e3` is V3509 (they are floats). Leading zeros are ignored: `007` is 7.

### Large values
- On VerseVM, `+ - *` stay exact beyond int64, including calculations that exceed it midway. On BPVM ([which VM is running](../uefn/05_Tooling_AIWorkflow/UseVerseVmOption.md)) an int has 64 bits, and overflow is a runtime error at that point ([Pitfalls in comparison, numbers and strings](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md), section 4).
- These fail with a runtime error outside int64 (`Value exceeds the range of a 64 bit integer.`): formatting, `Mod` / `Quotient` / `Clamp`. Even inside `if` it stops rather than fails.
- As an array index a large value fails; it works as a map key.
- Beyond about a million bits the process crashes (in a Verse runtime outside UEFN).

### Operations
- `+ - *`, unary `-`, `Abs` and comparisons work in `<computes>`, as do `ToString(int)` and `"{X}"`.
- Bit operations are functions: `BitAnd` `BitOr` `BitXor` `BitNot`, `BitShiftLeft[]` `BitShiftRight[]` (failable; right shift is arithmetic).
- An int is accepted as is only where a wider type is expected (`rational`, `comparable`, `any`, `void`).
- For division see [rational](rational.md), for mixing with float see [arithmetic](arithmetic.md).

### Conversions
A wrong type is V3509 for a variable or argument and V3510 for a return value.

| Conversion | Code |
|---|---|
| int to float | `I * 1.0` |
| float to int | `Int[F]`, `Floor[F]`, `Ceil[F]`, `Round[F]` ([float](float.md)) |
| rational to int | `Floor(R)`, `Ceil(R)` ([rational](rational.md)) |
| int to string | `"{I}"`, `ToString(I)` |
| string to int | No standard function (as of v44.10) |
| int to logic | `logic{I <> 0}` |
| logic to int | `if (L?) then 1 else 0` |
| int to `?int` | `option{I}` |
| `?int` to int | `O? or 0`, `if (I := O?)` |
| enum to int | No conversion. Choose the value with `case` |

A ranged int (`percent := type{_X:int where 0 <= _X, _X <= 100}`) accepts a literal inside the range; `X:percent = 300` is V3509. Check a variable with `percent[I]`, which fails outside the range. A `percent` fits an int as is ([type](type.md)).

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
