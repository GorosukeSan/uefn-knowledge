# comparable

> Summary: `comparable` is the collective type of values that can be compared with `=` and `<>`. It is required for map keys and search arguments.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F(A:comparable, B:comparable)<computes><decides>:void = A = B
G(A:t, B:t where t:subtype(comparable))<computes><decides>:void = A = B
```

## Rules
- int, float, logic, char, string and enums are comparable. Tuples, arrays, maps and options are comparable when their contents are.
- A struct is comparable when all fields are; a class field makes it V3509.
- A class is comparable only when [unique](unique.md). Values of a `<unique>` interface are comparable too.
- Functions, `message` and `event` are not comparable (V3509).
- You cannot derive from it (`class(comparable)` is V3590).
- With `comparable` parameters the two sides may have different types (`F[1, "a"]` compiles and fails at run time). Use a type parameter to require one type.
- Overloads on comparable and a unique class are ambiguous ([overload rules](../uefn/01_VerseLanguage/OverloadRules.md)).

## Observed behaviour
- `Verified` (v44.10): `1/2 = 0.5`, `option{1} = 1` and `true = 1` compile and always fail.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

comparable_demo_device := class(creative_device):
    # Both arguments share one comparable type
    CountOf(Values:[]t, Target:t where t:subtype(comparable))<transacts>:int =
        Found := for (X : Values, X = Target):
            X
        Found.Length

    OnBegin<override>()<suspends>:void =
        Print("ones={CountOf(array{1, 2, 1}, 1)}")
```

## Common mistakes
- Comparing plain classes with `=` (V3509).
- Comparing int with float, which always fails.
- Comparing an option with its contents; write `Opt? = 42`.

## Related
[comparison](comparison.md) / [map](map.md) / [where](where.md) / [any](any.md) / [unique](unique.md) / [OverloadRules](../uefn/01_VerseLanguage/OverloadRules.md)
