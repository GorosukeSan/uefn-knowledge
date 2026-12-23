# void

> Summary: `void` means "the value carries no meaning". As a return type the body's value is discarded; as a parameter it accepts anything.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F():void = 1
X:void = 2
```

## Rules
| Code | Result |
|---|---|
| `F():void = 1` | Passes (the value is discarded) |
| `"a"` or `1` to a `void` parameter | Passes |
| Mixed types in `[]void` | Passes |
| Putting a `void` value in a variable of another type | V3509 |
| An `int->int` function into `type{_(:int):void}` | Passes |
| `G():void = F()` where `F` returns `tuple()` | Passes |
| `void` as a definition name | V3514 |

- Because `void` accepts anything, it cannot be overloaded against other types.
- An `if` without `else` has the value void.
- Use it for procedures, callback types whose result is unused, and `<decides>` functions that need no value.

## Observed behaviour
- The value of a void function and a parameter accepting anything behave the same in a UEFN live session (v44.10) (Verified).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

on_hit := type{_(:int):void}

Ignore(Value:int):void = {}

Run():void =
    Callback:on_hit = Ignore
    Callback(3)
```

## Common mistakes
- Expecting to get a value back out of `X:void`.

## Related
- [any](any.md) / [type](type.md) / [tuple](tuple.md)
- [Overload rules](../uefn/01_VerseLanguage/OverloadRules.md)
