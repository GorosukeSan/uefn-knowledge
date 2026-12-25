# case

> Summary: `case` compares a value with literal patterns from the top and evaluates the first matching arm. A case that does not cover every value is failable and only allowed in a failure context (V3512).
> Applies to: UEFN v44.10

## Syntax
```verse
case (X):
    1 => "one"
    2 => "two"
    _ => "other"
```

## Rules
### Types and patterns
- Allowed: `int` (including negative and maximum values), `string`, `char`, `logic`, enums (qualified, `color.Red`). A class value allows a case with only `_`.
- Not allowed: `float`, tuples, `option{1}`, constant names as patterns (V3617). An unqualified enum value is V3506. A pattern of another type is V3618 (so is `false =>` for an `?int` value).
- A name as a pattern to receive the value (`N =>`) is V3506. A `case (X):` with no arms is V3615.
- For several expressions in one arm, break the line after `=>` and indent them. Indenting more lines under `1 => Print("a")` is V3620.

```verse
case (X):
    1 =>
        Print("one")
        10
    _ =>
        0
```

- Several values in one arm (`1, 2 =>`) is V3620. There are no guard conditions as of v44.10.
- `_` must be single and last (V3616).

### Exhaustiveness
- Outside a failure context, a case that misses values is V3512.
- A closed enum needs no `_` when all values are listed; an extra `_` is warning V2302.
- `enum<open>` and `logic` need `_` even when all values are listed (V3512).
- A range-limited int type (`type{_X:int where 0 <= _X, _X < 3}`) also needs `_` even when every possible value is listed.
- Duplicate arms are V3616 for an enum. For `int`, `string`, `char` and `logic` they are not an error, and the upper one is chosen.

### In a failure context
- In a `<decides>` function or `if` condition you may omit `_`; no match means failure. A failure in an arm fails the whole case, and `set` in that arm is rolled back.
- The subject is evaluated once. The result type is the common supertype of all arms (`1` and `"a"` give `comparable`). An arm that ends in `return` or `break` does not affect it.
- The result is a value: `set (case (N) { 1 => A; _ => B }) = 9` does not change `A` or `B`. `set` inside each arm instead.

## Observed behaviour
- v44.10: case on int and string with `_`.
- v44.00: with duplicate `int` arms the upper one is chosen; a case without `_` in an `if` condition goes to else on no match.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

light_color := enum:
    Red
    Yellow
    Green

case_demo_device := class(creative_device):
    # A closed enum needs no wildcard
    NameOf(Color:light_color):string =
        case (Color):
            light_color.Red => "stop"
            light_color.Yellow => "wait"
            light_color.Green => "go"

    OnBegin<override>()<suspends>:void =
        Print(NameOf(light_color.Green))
```

## Common mistakes
- Listing only `true` and `false` for a `logic` (`_` is required).
- Trying to branch on a float; convert with `Round[]` or similar first.

## Related
[enum](enum.md) / [if](if.md) / [failure](failure.md) / [decides](decides.md) / [float](float.md)
