# string

> Summary: `string` is an alias of `[]char` (an array of UTF-8 bytes). `Length` and indexing are per byte; concatenate with `+` and interpolate with `"{expr}"`.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
- Escapes are `\t` `\n` `\r` `\"` `\\` `\{` `\}` `\'`. Others are V3100 (`\u{3042}` too; write non-ASCII characters directly).
- Interpolation: `"i={X} e={X + 1}"`; strings can be nested inside. Write `\{` for a literal brace.
- An empty interpolation `"a{}b"` is ignored. `"{1; 2}"` uses the last value (`2`).
- A literal cannot span lines (use `"\n"` or `+`).
- **`<# ... #>` is removed as a block comment even inside a string.** A single `#` stays.

## Rules
- `[]char` and `string` are interchangeable.
- `Length` counts bytes: `"a"` = 1, `"é"` = 2, the Japanese letter A (U+3042) = 3, an emoji = 4.
- `S[I]` can fail and returns a one-byte `char`.
- Interpolation turns into `ToString(expr)` calls and concatenation, so your own `ToString(P:pt):string` is used too.
- Cannot be interpolated: arrays (V3509), `char32` variables (V3509). A failable expression (`"{A[5]}"`) is V3512.
- `+` is array concatenation; `"a" + 'b'` is V3509.
- `=` / `<>` compare bytes, case-sensitively. `<` is V3509.
- `ToString` exists for int, float, string and char (float with six decimals).
- It can be a map key.
- The v44.00 digest has no Split / Contains / ParseInt / ToUpper. Build them with `Find` (one char), `Slice` and `for`.

## Observed behaviour
UEFN live sessions (v44.00, v44.10) matched the standalone runtime (Verified): a three-byte character has `Length` 3, indexing is per byte, concatenation and interpolated expressions.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

Greet(Name:string, N:int):string =
    "{Name} x{N} ({Name.Length} bytes)"

Run():void =
    Print(Greet("Ada", 2))
```

## Common mistakes
- Treating `Length` as the number of characters. `Slice` can cut in the middle of UTF-8 without failing. For per-character work use `char32` ([char](char.md)).
- `=` with a value of another type (`1 = "1"`) compiles and always fails.

## Related
- [char](char.md) / [array](array.md) / [comparison](comparison.md) / [message](message.md)
- API: [Slice](../verse-api/Verse/array/Slice.md) / [Find](../verse-api/Verse/array/Find.md) / [ToString](../verse-api/Verse/Verse/ToString.md) / [Join](../verse-api/Verse/Verse/Join.md)
