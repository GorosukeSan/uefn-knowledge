# sync

> Summary: `sync` starts two or more expressions concurrently and waits for all of them. The result is a tuple in written order. Cancelling from outside stops every arm.
> Applies to: UEFN v44.00

## Syntax
| Code | Result |
|---|---|
| `R := sync:` with two or more expressions below | Take `R(0)`, `R(1)` |
| Used as a statement (result unused) | OK |
| Only one expression | V3539 |
| Fewer than two async expressions | V3538 |
| In a non-`<suspends>` function | V3512 |
| Iteration form `sync(I := 1..3) { W(I) }` | V3552 |
| `sync` inside `for` or `loop` | OK |
| `return` in an arm | OK; V3534 when the sync is the function's return value ([return](return.md)) |
| `break` in an arm (with an outer loop) | V3581 |

## Rules
- The result is a tuple of the arm types (they may differ). As the last expression of a void function it is `void`.
- When all arms have the same type it can be received as an array, `Results:[]int = sync:`. With mixed types that is V3509 (V3510 as a function's return value).
- With at least two async arms you may mix in immediate expressions; their values are included.
- Arms start in written order, each running to its first wait before the next starts.
- Nothing continues until all arms finish. Results follow written order, not finishing order.
- `return` in an arm leaves the function; other arms are cancelled and their defers run.
- Outer cancellation (such as losing a race) cancels all running arms.
- Take elements with parentheses, `R(0)` ([tuple](tuple.md)).
- One arm that never finishes blocks everything. Wrap in [race](race.md) for a time limit.
- When the count is known only at run time, collect [spawn](spawn.md)ed tasks in an array and `Await()` them in order.

## Observed behaviour
The following hold in a UEFN live session (v44.00, VerseVM).
- Two arms run concurrently and the result is in written order.
- `return` in an arm cancels the other, running its defers.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

LoadA()<suspends>:int =
    Sleep(1.0)
    1

LoadB()<suspends>:string =
    Sleep(2.0)
    "b"

# Waits for both concurrently and returns a tuple
LoadBoth()<suspends>:tuple(int, string) =
    sync:
        LoadA()
        LoadB()
```

## Related
- [race](race.md) / [rush](rush.md) / [spawn](spawn.md) / [suspends](suspends.md)
