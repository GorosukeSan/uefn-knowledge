# race

> Summary: `race` starts two or more async expressions concurrently and returns the value of the first to finish. Losing arms are cancelled at their next suspension point and their defers run. On a tie the arm written first wins.
> Applies to: UEFN v44.00

## Syntax
| Form | Result |
|---|---|
| `X := race:` with two or more async expressions below | OK |
| An arm as `block:` with several expressions | OK (the last is the arm's value) |
| An immediate expression (`2`) as an arm | V3538 |
| A `<decides>` expression (`A[0]`) as an arm | V3512 + V3538 |
| Non-`<suspends>` context, or inside an `if` condition | V3512 |
| Iteration form `race(N : A): W(N)` | V3552 |
| `return` in an arm | OK (leaves the function) |
| `break` in an arm (with an outer loop) | V3581 |

## Rules
- The result type is the common type of all arms. `int` with `float`, or `?int` with `false`, gives `comparable`. For timeouts write `X:?int = race:`.
- On the same tick the arm written first wins.
- If the first arm finishes without waiting, later arms are not started.
- A losing arm stops at its next suspension point. One resumed on the deciding tick before the decision runs up to its next wait.
- Defers run for the winner, then for losers in reverse order of writing (LIFO), all before the statement after race.
- Tasks started with `spawn` inside an arm are not stopped when the arm loses ([spawn](spawn.md)). A [branch](branch.md) inside an arm is.
- `return` in an arm cancels the others and leaves the function.
- Put cleanup in defer. `<suspends>` functions cannot be called inside defer ([defer](defer.md)).
- In sessions that do not use the Verse VM, the `defer` of a losing arm does not run if the arm was waiting in another `race`, `sync` or `rush` written in the same function as that `defer` (v44.10).
- Do not rely on the first statements of later arms (such as a start signal). [rush](rush.md) starts every arm.
- To leave a loop, inspect the race result and then `break`.

## Observed behaviour
The following hold in a UEFN live session (v44.00, VerseVM).
- Winner's defer, then losers' from the last written.
- On a tie, the arm written first wins.
- When the first arm finishes without waiting, later arms never start.

## Samples
A time limit:
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

WaitResult()<suspends>:?int =
    Sleep(5.0)
    option{1}

# Gives up after Seconds. The ?int return type keeps the result from becoming comparable
WithTimeout(Seconds:float)<suspends>:?int =
    race:
        WaitResult()
        block:
            Sleep(Seconds)
            false
```

## Related
- [sync](sync.md) / [rush](rush.md) / [branch](branch.md) / [suspends](suspends.md)
