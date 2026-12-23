# converges

> Summary: `<converges>` declares that a function always terminates. You cannot put it on your own implementation; it is only valid on native declarations, abstract methods and function types.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
factory := interface:
    Make()<converges>:int          # abstract method
Use(G()<converges>:int):int        # function type
```

## Where it can be used
| Place | Allowed |
|---|---|
| Abstract interface method, function type, native declaration in a digest | Yes |
| Your own function body, or an override implementing a `<converges>` method | No (V3565) |
| Your own class | No (V3565) |

## Rules
- The effect set is empty (no `var` reads, no non-termination).
- A `<computes>` function cannot be passed where a `<converges>` function type is expected (V3509).
- Combining with `<computes>` or `<transacts>` is V3565.
- Functions callable in constant and field initializers are `<converges>` ones such as `MakeColorFromHex`. Your own function cannot be called there even if `<computes>` (V3582).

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
