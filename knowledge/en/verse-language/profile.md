# profile (logging elapsed time)

> Summary: A block wrapped in `profile("name"):` logs its elapsed time as `name 1.234500 ms`. You cannot call `<suspends>` functions inside, and wrapping can change the speed of the code inside.
> Applies to: UEFN v44.00

## Syntax
```verse
profile("find enemies"):
    for (E : Enemies) { Check(E) }
```

The name may contain interpolation (`profile("search {Count}")`). Bindings made inside are visible only inside the block.

It is an expression, so you can keep the last value of the block:

```verse
Result := profile("sum"):
    SumAll(Items)
```

## Rules
| Code | Result |
|---|---|
| `profile:` without a name | Passes |
| A `string` variable or interpolation as the name | Passes |
| A number or a `message` as the name | V3540 |
| Empty block | V3544 |
| In a `<computes>` function | Passes |
| `return` or `break` inside | Passes |
| A failable expression inside | Passes in a `<decides>` function |
| `profile` alone as an `if` condition | V3513 |
| In a field default | V3675 (functions only) |
| Calling a `<suspends>` function inside | V3512 |

- The log channel is `VerseProfile`, one line per pass, in both VerseVM and BPVM sessions.
- Seven runs of the same code gave medians within 10% across sessions for most items.
- One iteration takes a few hundred ns, so wrap a `for` of several thousand iterations and divide. An empty loop already cost 196 ns (VerseVM) / 440 ns (BPVM) per iteration.
- `<suspends>` functions cannot be called inside (V3512), so waiting cannot be timed.
- Some code gets slower when wrapped. In a v44.00 VerseVM session, 4,000 `set A += array{X}` into an array outside the block took 42 ms inside `profile`, while the same written directly in a `<suspends>` function without `profile` fit in one frame even at 16,000. Do not judge append speed from `profile` alone.
- Differences of `GetSecondsSinceEpoch` are no substitute: it does not advance within a frame.
- Heavy `Print` output gets throttled and drops some log lines; print less while measuring.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

SumAll(Items:[]int)<transacts>:int =
    var Total:int = 0
    profile("sum {Items.Length}"):
        for (X : Items):
            set Total += X
    Total
```

## Related
- [effects](effects.md) / [suspends](suspends.md) / [for](for.md)
