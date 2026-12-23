# Comparison (= <> < <= > >=)

> Summary: A comparison is a failable expression that yields the left operand when true and fails otherwise. `=` / `<>` accept different types and usually fail then (exceptions are in the table below). `< <= > >=` work only between two ints or two floats.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
if (A = B, A <> C, 0 < X <= 100):
```

## Rules
- Outside a failure context it is V3512. `==` and `!=` are V3100.
- Ordering int against float (`1 < 1.5`) is V3509, as is ordering strings, chars, arrays, structs, enums or logic.
- On success the value is the left operand (`(3 < 5)` is 3). `A < B < C` requires both and yields A.
- Operands are evaluated left to right; on failure any `set` inside them is rolled back.
- Arrays compare elements and order, structs compare fields, `class<unique>` compares identity, maps also compare insertion order.
- For float, `NaN = NaN` succeeds and so does `-0.0 = 0.0` ([NaN](NaN.md), [float](float.md)).

### `=` between different or similar types
All of these compile (`Verified`, v44.10).

| Left | Right | Result |
|---|---|---|
| `array{1}` | `array{1.0}` | Fails |
| `(1, 2)` (tuple) | `array{1, 2}` | Succeeds |
| empty `[]int` | empty `[]float` | Succeeds |
| `"a"` | `array{'a'}` | Succeeds |
| `'a'` | `"a"` / `"a"[0]` | Fails / succeeds |
| `option{1}` | `1` | Fails |
| empty `?int` | `false`, empty `?float` | Succeeds |
| `true` | `1` | Fails |
| same name in another enum, same contents in another struct | | Fails |
| `map{1 => 2, 3 => 4}` | `map{3 => 4, 1 => 2}` | Fails |
| `0.1 + 0.2` | `0.3` | Fails |
| `4 / 2` (rational) | `2` | Succeeds |

### Standard types (`Build-verified`, v44.10)
- Comparable: `entity`, `component`, `agent` and `player`, `fort_character`, `team`, `vector3`, `rotation`, `transform`, `color`, `<unique>` interfaces.
- Not comparable (V3509): plain classes and interfaces, structs holding a class, `any`, functions, types, `message`, `tag`, `task`, `event`, devices such as `trigger_device`.
- `vector3`, string, char and rational have no `<`. You cannot define `operator'<'` (V3514).

## Observed behaviour
- `Verified` (v44.10): `A < B < C` evaluates each operand once from the left; the value of `=` keeps the left operand's type.
- `Verified` (v44.00): int and float values held as `comparable` are not equal.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

compare_demo_device := class(creative_device):
    # Uses the value of the comparison (its left side)
    Larger(A:int, B:int)<computes>:int =
        (A > B) or B

    OnBegin<override>()<suspends>:void =
        Value := Larger(3, 8)
        if (0 < Value <= 10):
            Print("in range {Value}")
```

## Common mistakes
- Comparing int with float such as `if (Count = 0.0)` (silently takes else). Convert first.
- Ordering strings (not available).

## Related
[comparable](comparable.md) / [logic](logic.md) / [failure](failure.md) / [if](if.md) / [EqualityAndNumericPitfalls](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
