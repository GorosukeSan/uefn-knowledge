# char / char32

> Summary: `char` is one UTF-8 byte (0–255); `char32` is one Unicode code point. `'a'` is a `char`, `'é'` is a `char32`, and neither can be assigned to the other.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
'a'          # char
'\n'         # escapes: \n \t \' \\ \{ \}
'é'          # char32 (non-ASCII)
0o41         # a char in hex (65)
0u3042       # a char32 in hex
```

## Rules
- `string` is `[]char` ([string](string.md)). `[]char32` is not a `string` (V3509).
- `C:char = 'é'` and `C:char32 = 'a'` are both V3509. `''` and `'ab'` are V3100.
- `=` and `<>` work between values of the same type. There is no `<` (V3509).
- `'a' + 'b'` is V3509. Chars can be used in `case`.
- A `.` directly after the int literal `0x10FFFF` is V3100; wrap it in parentheses.
- Iterating a string with `for` yields `char` bytes, so a non-ASCII letter comes as 2–3 items. There is no function to split by code point as of v44.10.
- `"{C}"` with a `char32` variable is V3509 (a literal such as `'é'` written directly is accepted).

### Built-in conversion extension methods
`ToCodeUnit()` (char to int), `ToCodePoint()` (char32 to int), `ToChar[]` / `ToChar32[]` (from int; out of range and surrogates fail), `ToAsciiChar32[]` (succeeds only for 0–127) and `ToChars()` (char32 to UTF-8 `[]char`) work in the type checker and the standalone runtime. The v44.10 digests do not declare them; whether they work in UEFN is `Unverified`.

## Observed behaviour
- `Verified` (v44.10): `'a' = "a"` fails, `'a' = "a"[0]` succeeds, `'a' = 97` fails, `'a' = 0o61` succeeds.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

char_demo_device := class(creative_device):
    # Counts separator bytes
    CountSeparators(Text:string)<transacts>:int =
        Found := for (C : Text, C = ','):
            C
        Found.Length

    OnBegin<override>()<suspends>:void =
        Print("separators={CountSeparators("a,b,c")}")
```

## Common mistakes
- Comparing order with `<`.
- Assuming one iteration over a string is one letter.

## Related
[string](string.md) / [int](int.md) / [comparison](comparison.md) / [case](case.md) / [for](for.md)
