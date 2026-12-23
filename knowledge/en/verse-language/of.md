# of (`Function of Argument`)

> Summary: `F of X` is another way to write the call `F(X)`. For several arguments, `F of (1, 2)`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F of 1
F of (1, 2)
```

## Rules
| Code | Result |
|---|---|
| `F of 1`, `F of (1, 2)` | Passes |
| Line break after `of` to list arguments | V3100 |
| `array of 1, 2` (built-in macro) | V3502 |
| `c of X := 1` (constructing a class) | V3509 |
| `of := 1` (as a definition name) | Passes the type check |

- Calls to failable functions use the [at](at.md) form.
- Few readers know this form, so use parentheses in your own code and translate it when you see it elsewhere or in compiler output.

## Observed behaviour
- `G of 3` passes a UEFN build (Build-verified, v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

Square(X:int)<computes>:int =
    X * X

Run()<transacts>:int =
    Square of 7
```

## Related
- [at](at.md) / [tuple](tuple.md) / [array](array.md)
