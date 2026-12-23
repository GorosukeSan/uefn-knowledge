# case

> Summary: `case` compares a value with literal patterns from the top and evaluates the first matching arm. A case that does not cover every value is failable and only allowed in a failure context (V3512).
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
case (X):
    1 => "one"
    2 => "two"
    _ => "other"
```

## Rules
### Types and patterns
- Allowed: `int` (including negative and maximum values), `string`, `char`, `logic`, enums (qualified, `color.Red`). A class value allows a case with only `_`.
- Not allowed: `float`, tuples, options, constant names as patterns (V3617). An unqualified enum value is V3506. A pattern of another type is V3618.
- Several values in one arm (`1, 2 =>`) is V3620. There are no guard conditions as of v44.10.
- `_` must be single and last (V3616).

### Exhaustiveness
- Outside a failure context, a case that misses values is V3512.
- A closed enum needs no `_` when all values are listed; an extra `_` is warning V2302.
- `enum<open>` and `logic` need `_` even when all values are listed (V3512).
- Duplicate arms are not an error; the upper one is chosen.

### In a failure context
- In a `<decides>` function or `if` condition you may omit `_`; no match means failure. A failure in an arm fails the whole case, and `set` in that arm is rolled back.
- The subject is evaluated once. The result type is the common supertype of all arms (`1` and `"a"` give `comparable`).

## Observed behaviour
- `Verified` (v44.10): case on int and string with `_`.
- `Verified` (v44.00): with duplicate arms the upper one is chosen; a case without `_` in an `if` condition goes to else on no match.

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
