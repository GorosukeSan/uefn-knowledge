# sync

> Summary: `sync` starts two or more expressions concurrently and waits for all of them. The result is a tuple in written order. Cancelling from outside stops every arm.
> Applies to: UEFN v44.00 | Confidence: Verified

## Syntax
| Code | Result |
|---|---|
| `R := sync:` with two or more expressions below | Take `R(0)`, `R(1)` |
| Used as a statement (result unused) | OK |
| Only one expression | V3539 |
| Fewer than two async expressions | V3538 |
| In a non-`<suspends>` function | V3512 |
| Iteration form `sync(I := 1..3): W(I)` | V3552 |
| `return` in an arm | OK |

## Rules
- The result is a tuple of the arm types (they may differ). If `void` is required it is `void`.
- With at least two async arms you may mix in immediate expressions; their values are included.
- Arms start in written order, each running to its first wait before the next starts.
- Nothing continues until all arms finish. Results follow written order, not finishing order.
- `return` in an arm leaves the function; other arms are cancelled and their defers run.
- Outer cancellation (such as losing a race) cancels all running arms.
- Take elements with parentheses, `R(0)` ([tuple](tuple.md)).
- One arm that never finishes blocks everything. Wrap in [race](race.md) for a time limit.
- When the count is known only at run time, collect [spawn](spawn.md)ed tasks in an array and `Await()` them in order.

## Observed behaviour
A UEFN live session (v44.00, VerseVM) matched the standalone runtime (Verified).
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
