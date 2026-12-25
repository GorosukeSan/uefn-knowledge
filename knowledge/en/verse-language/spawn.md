# spawn

> Summary: `spawn{F()}` starts a `<suspends>` function as a separate task and returns a `task(t)`; the caller does not wait. The body is a single call of a `<suspends>` function, and the task is not stopped by cancelling the caller.
> Applies to: UEFN v44.00

## Syntax
| Code | Result |
|---|---|
| `spawn{W()}`, `spawn{O.Run()}`, `spawn{W(A() + 1)}` | OK |
| `spawn:` with one call below | OK |
| `spawn{E.Await()}`, `spawn{Sleep(1.0)}` | OK |
| Two expressions under `spawn:` | V3508 |
| `spawn{block{W()}}`, `spawn{sync{...}}` (not a call) | V3502 |
| `spawn{G()}` (not `<suspends>`) / `spawn{}` | V3538 / V3539 |
| `spawn{return}` | V3551 |
| A `<decides>` call | V3512 |

## Rules
- The type is `task(return type)`. Writing the name `task` needs `using { /Verse.org/Concurrency }` (not needed for `T := spawn{...}`).
- A non-`<suspends>` function can use `spawn` if it has no effect specifier. It is also allowed in `for` and `loop` bodies.
- It is V3512 in `<transacts>` or `<computes>` functions, in `if` conditions and `for` parentheses, in a class `block:`, and in an initial value outside a function (`T:task(void) = spawn{W()}`). A bare `spawn{W()}` directly in a module is V3560.
- It does not count as waiting: as a `race` arm it is V3538, and a `loop` with only a `spawn` is V3579.
- The new task starts immediately and runs to its first wait before control returns to the caller.
- Arguments are the values at the time of spawn.
- The task is independent of the caller: spawned inside the losing arm of a `race`, it still runs to the end.
- The only `task` member is `Await()<suspends>`. There is no `Cancel` as of v44.00 (V3506).
- `Await()` returns at once for a finished task, and gives the same value however often or from however many places it is called. Losing a race cancels only the `Await`, not the task.
- For work you need to stop, do not spawn it: put it in a [race](race.md) arm. For work that only runs alongside the rest of the function, use [branch](branch.md); whether a `branch` stops when the function ends depends on "Use Verse VM".
- To run steps in sequence, put them in a `<suspends>` function and call that.
- For a number of concurrent jobs known only at run time, collect spawned tasks in an array with `for` and `Await()` them in order.
- `Sleep(0.0)` waits for the next update, `Sleep(Inf)` returns only when cancelled, and a negative value returns without waiting.

## Observed behaviour
The following hold in a UEFN live session (v44.00, VerseVM).
- Right after spawn, the task runs to its first wait before the next statement.
- A task spawned inside a losing race arm is not stopped.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Concurrency }

Countdown(N:int)<suspends>:int =
    for (I := 1..N):
        Sleep(1.0)
    N

# Starts from a non-suspends function and returns the task
StartCountdown():task(int) =
    spawn{ Countdown(3) }

WaitCountdown()<suspends>:int =
    T := StartCountdown()
    T.Await()
```

## Related
- [suspends](suspends.md) / [sync](sync.md) / [race](race.md) / [rush](rush.md) / [branch](branch.md) / [effects](effects.md)
