# profile (logging elapsed time)

> Summary: A block wrapped in `profile("name"):` logs its elapsed time as `name 1.234500 ms`. You cannot call `<suspends>` functions inside, and wrapping can change the speed of the code inside.
> Applies to: UEFN v44.00 | Confidence: Verified

## Syntax
```verse
# fragment
profile("find enemies"):
    for (E : Enemies) { Check(E) }
```

The name may contain interpolation (`profile("search {Count}")`). Bindings made inside are visible only inside the block.

## Rules
- The log channel is `VerseProfile`, one line per pass. Checked in both VerseVM and BPVM sessions.
- Seven runs of the same code gave medians within 10% across sessions for most items.
- One iteration takes a few hundred ns, so wrap a `for` of several thousand iterations and divide. An empty loop already cost 196 ns (VerseVM) / 440 ns (BPVM) per iteration.
- `<suspends>` functions cannot be called inside (V3512), so waiting cannot be timed.
- Some code gets slower when wrapped (VerseVM, Partially verified). 4,000 `set A += array{X}` into an array outside the block took 42 ms inside `profile`, while the same written directly in a `<suspends>` function without `profile` fit in one frame even at 16,000. Do not judge append speed from `profile` alone.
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
