# string

> Summary: `string` is an alias of `[]char` (an array of UTF-8 bytes). `Length` and indexing are per byte; concatenate with `+` and interpolate with `"{expr}"`.
> Applies to: UEFN v44.10

## Syntax
- Escapes are `\t` `\n` `\r` `\"` `\\` `\{` `\}` `\'` and `\#` `\&` `\<` `\>` `\~`. Others such as `\0` or `\/` are V3100 (`\u{3042}` too; write non-ASCII characters directly).
- Interpolation: `"i={X} e={X + 1}"`; strings can be nested inside. Write `\{` and `\}` for literal braces; a bare `}` is V3100 too.
- An empty interpolation `"a{}b"` is ignored. `"{1; 2}"` uses the last value (`2`).
- A literal cannot span lines (use `"\n"` or `+`). To wrap a long literal in the source only, break the line inside an empty interpolation; no newline is added:

```verse
Text:string = "first half of a long text{
    } and the second half"
```

- **`<# ... #>` is removed as a block comment even inside a string.** A single `#` stays.

## Rules
- `[]char` and `string` are interchangeable.
- `Length` counts bytes: `"a"` = 1, `"é"` = 2, the Japanese letter A (U+3042) = 3, the emoji `"😀"` = 4.
- `S[I]` can fail and returns a one-byte `char`.
- Interpolation turns into `ToString(expr)` calls and concatenation, so your own `ToString(P:pt):string` is used too.
- `"{2, 3}"` calls `ToString(2, 3)`; it is V3509 unless you define a two-parameter `ToString`.
- `+` is array concatenation; `"a" + 'b'` is V3509.
- `=` / `<>` compare bytes, case-sensitively. `<` is V3509.
- To add one char, write `"a{'b'}"` or `"a" + array{'b'}`. On a `var` string, `set S[0] = 'z'` replaces one byte (in a failure context).
- It can be a map key and the subject of `case`.
- The v44.10 digest has no Split / Contains / ParseInt / ToUpper for strings, and no function that turns `"12"` into an int. Build them with `Find` (one char), `Slice` and `for`.
- To replace text, use `S.ReplaceAll(",", " / ")`. It is `<transacts>`, so it is V3512 in a `<computes>` function.

### What can be interpolated
| Value | Result |
|---|---|
| int, string, char | Works |
| float | Six decimals. V3512 in a `<computes>` function |
| `vector3`, `rotation`, `transform` of `/Verse.org/SpatialMath` | Works with the `using`. V3512 in a `<computes>` function |
| `vector2`, `vector3`, `rotation` of `/UnrealEngine.com/Temporary/SpatialMath` | Same: works with the `using`, V3512 in a `<computes>` function |
| logic, enum, option, rational | V3509 |
| array, map, tuple, struct, class, `agent`, `message`, `any` | V3509 |
| A `char32` variable | V3509 (a literal such as `'é'` is accepted) |
| A failable expression, `"{A[5]}"` | V3512 outside a failure context |

Turn the V3509 types into a string first: `if (Flag?) then "on" else "off"` for logic, `Opt? or 0` for an option, `Localize(Text)` for a `message`. For an enum or struct, define your own `ToString(X:my_enum):string` and it can be interpolated directly.

A failable expression can be interpolated inside an `if` condition, as in `if (S := "{A[5]}"):`, or in a `<transacts><decides>` function. If the element does not exist, no string is made and the expression fails.

## Observed behaviour
In UEFN live sessions (v44.00, v44.10), a three-byte character has `Length` 3, indexing is per byte, and concatenation and interpolated expressions work as above.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

Greet(Name:string, N:int):string =
    "{Name} x{N} ({Name.Length} bytes)"

Run():void =
    Print(Greet("Ada", 2))
```

## Common mistakes
- Treating `Length` as the number of characters. `Slice` can cut in the middle of UTF-8 without failing. There is no standard function to split a string into characters as of v44.10 ([char](char.md)).
- `=` with a value of another type (`1 = "1"`) compiles and always fails.
- `Find` looks for one char, as in `S.Find['l']`. It cannot search for a string inside another string, and `S.Find["ll"]` still compiles, so no error warns you.

## Related
- [char](char.md) / [array](array.md) / [comparison](comparison.md) / [message](message.md)
- API: [Slice](../verse-api/Verse/array/README.md) / [Find](../verse-api/Verse/array/README.md) / [ReplaceAll](../verse-api/Verse/array/README.md) / [ToString](../verse-api/Verse/Verse/ToString.md) / [Join](../verse-api/Verse/Verse/Join.md)
