# continue

> Summary: `continue` is a reserved word; using it is error V3101 ("reserved for future use"). Skip elements with a `for` filter or an `if`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
There is no valid form as of v44.10. Put the skip condition in the `for` parentheses.
```verse
# fragment
for (X : Values, X > 0):
    Use(X)
```

## Rules
- `continue` in the body of `for` or `loop` is V3101.
- Using it as a name (`continue := 1`) is also V3101. `yield` is reserved in the same way.
- An element for which a failable expression in the `for` parentheses fails is skipped and left out of the result ([for](for.md)).
- To skip partway through a body, put the rest inside an `if`; in a `loop` this proceeds to the next iteration.

## Observed behaviour
- `Build-verified` (v44.10): the UEFN build also reports V3101.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

continue_demo_device := class(creative_device):
    # Skips with a filter instead of continue
    SumPositive(Values:[]int)<transacts>:int =
        var Sum:int = 0
        for (V : Values, V > 0):
            set Sum += V
        Sum

    OnBegin<override>()<suspends>:void =
        Print("sum={SumPositive(array{3, -1, 4})}")
```

## Common mistakes
- Trying to `continue` at the top of the body; move the condition into the `for` parentheses (values can be bound there too).
- Using `return` instead (it ends the whole function).

## Related
[for](for.md) / [loop](loop.md) / [break](break.md)
