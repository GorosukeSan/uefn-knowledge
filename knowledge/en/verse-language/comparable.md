# comparable

> Summary: `comparable` is the collective type of values that can be compared with `=` and `<>`. It is required for map keys and search arguments.
> Applies to: UEFN v44.10

## Syntax
```verse
F(A:comparable, B:comparable)<computes><decides>:void = A = B
G(A:t, B:t where t:subtype(comparable))<computes><decides>:void = A = B
```

## Rules
Some comparable types still cannot be map keys.

| Type | Compare with `=` | Map key |
|---|---|---|
| int, float, rational, logic, char, char32, string, enum | Yes | Yes |
| `comparable` | Yes | Yes |
| A [unique](unique.md) class and its subclasses | Yes | Yes |
| A `<unique>` interface and classes implementing it | Yes | Yes |
| `agent`, `player`, `entity`, `component`, `team` | Yes | Yes |
| option, tuple, struct | When everything inside is comparable | When everything inside can be a key |
| Arrays (other than string), maps | When everything inside is comparable | V3502 |
| Plain classes and interfaces, `any`, `weak_map` | V3509 | V3509 |
| Functions, types, `message`, `event`, devices | V3509 | V3509 |

- One plain class field makes a struct V3509. A `<unique>` class field is fine.
- A value held as `comparable` can only be compared or used as a key. `int[C]`, a cast to a unique class and `"{C}"` are all V3509. Elements of a mixed array such as `array{1, "a"}` are `comparable` too.
- You cannot derive from it (`class(comparable)` is V3590).
- With `comparable` parameters the two sides may have different types (`F[1, "a"]` compiles and fails at run time). A type parameter does not prevent this: in `G[1, "a"]`, `t` becomes `comparable`. To make a type mismatch a compile error, use a concrete parameter type such as `int`.
- A function taking `comparable` cannot be overloaded with one taking a comparable type such as int, string or a unique class (V3532). A plain class is fine ([overload rules](../uefn/01_VerseLanguage/OverloadRules.md)).

## Observed behaviour
- v44.10: `1/2 = 0.5`, `option{1} = 1` and `true = 1` compile and always fail.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

comparable_demo_device := class(creative_device):
    # t can be any comparable type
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
[comparison](comparison.md) / [map](map.md) / [where](where.md) / [any](any.md) / [unique](unique.md) / [Overload rules](../uefn/01_VerseLanguage/OverloadRules.md)
