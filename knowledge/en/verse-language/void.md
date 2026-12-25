# void

> Summary: `void` means "the value carries no meaning". As a return type the body's value is discarded; as a parameter it accepts anything.
> Applies to: UEFN v44.10

## Syntax
```verse
F():void = 1
X:void = 2
```

## Rules
| Code | Result |
|---|---|
| Mixed types in `[]void` | Passes |
| Putting a `void` value in a variable of another type / returning it | V3509 / V3510 |
| Putting a `void` value in an `any` variable | Passes |
| An `int->int` function into `type{_(:int):void}` | Passes |
| `G():void = F()` where `F` returns `tuple()` | Passes |
| `void` as a definition name | V3514 |

- Because `void` accepts anything, a function with a `void` parameter cannot be overloaded with one taking another type (V3532).
- An `if` without `else` has the value void, so X in `X := if (A?) then 1` is not an int. Write the `else` when you need the value.
- Use it for procedures, callback types whose result is unused, and `<decides>` functions that need no value.

## Observed behaviour
- The value of a void function and a parameter accepting anything behave the same in a UEFN live session (v44.10).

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
