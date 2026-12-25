# converges

> Summary: `<converges>` declares that a function always terminates. You cannot put it on your own implementation; it is only valid on native declarations, abstract methods and function types.
> Applies to: UEFN v44.10

## Syntax
```verse
factory := interface:
    Make()<converges>:int          # abstract method
Use(G()<converges>:int):int        # function type
```

## Where it can be used
| Place | Allowed |
|---|---|
| Abstract interface method, function type, native declaration in a digest | Yes |
| Your own function body, or an override implementing a `<converges>` method | No (V3565). Changing the override to `<computes>` is V3532 / V3523 |
| Your own class, struct or interface | No (V3565) |

## Rules
- The effect set is empty (no `var` reads, no non-termination).
- A `<computes>` function may not terminate (recursion, for example), so it cannot be passed where a `<converges>` function type is expected (V3509).
- Combining with `<computes>` or `<transacts>` is V3565.
- Functions callable in constant and field initializers are `<converges>` ones such as `MakeColorFromHex`. Your own function cannot be called there even if `<computes>` (V3582).

| Field initializer | Result |
|---|---|
| `1 + 2 * 3`, `if`, `for`, `logic{}` | Allowed |
| `(array{1})[0] or 0` | Allowed |
| `(array{1})[0]` | V3512 (it can fail) |
| `if (X := (array{1})[0]) then X else 0` | V3512 (a failable result cannot be bound to a name here, even in a condition; use `or`) |
| Creating your own class `d{}`, `event(int){}` | Allowed |
| Your own function or `<constructor>` | V3582 |
| `Sqrt(2.0)`, `"{1}"` | V3582 |

- The table is for class fields. In a module-level constant, creating a class with no specifier or an `event(int){}` is V3512 (a `class<computes>` is allowed).
- To initialize a field with your own function, make it a `var` and `set` it in the class `block:`, which can call `<transacts>` functions.
- Local variable initializers and parameter defaults do not have this limit. In a parameter default, a function with no specifier is V3512.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

palette := class:
    # It is converges, so it may initialize a field
    Accent:color = MakeColorFromHex("ff8800")

converges_demo_device := class(creative_device):
    # Accepts only functions that always terminate
    Use(Builder()<converges>:int)<computes>:int =
        0

    OnBegin<override>()<suspends>:void =
        Colors := palette{}
        Print("red={Colors.Accent.R}")
```

## Common mistakes
- Copying it from a digest onto your own function (V3565).
- Calling your own `<computes>` function in an initializer (V3582).

## Related
[computes](computes.md) / [effects](effects.md) / [native](native.md) / [Class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)
