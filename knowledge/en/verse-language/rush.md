# rush

> Summary: `rush` starts two or more async expressions concurrently and continues with the value of the first to finish. The other arms keep running, but stop when the current task ends or is cancelled.
> Applies to: UEFN v44.00

## Syntax
| Form | Result |
|---|---|
| `X := rush:` with two or more async expressions below | OK |
| Only one arm | V3539 |
| An immediate expression as an arm | V3538 |
| `rush` inside `for` or `loop` | V3552; move it into a `<suspends>` function and call that |
| `return` in an arm | OK; V3534 when the rush is the function's return value ([return](return.md)) |
| `break` in an arm | V3581; leaving a loop written inside the arm is fine |
| Iteration form `rush(I := 2..4) { W(I) }` | V3552 |
| In a non-`<suspends>` function | V3512 |

## Rules
- The result type is the common type of the arms (only [sync](sync.md) gives a tuple).
- The value comes from the first arm to finish. In a Verse runtime outside UEFN, when arms finished on the same tick the one written first was returned.
- Every arm is always started, even when the first finishes without waiting.
- The remaining arms keep running alongside the statements after rush, and their defers run normally when they finish.
- The remaining arms are children of the current task.
  - In a session with "Use Verse VM" on, they keep running after the function containing rush returns, while the same task continues. For work that must outlast the function, use [spawn](spawn.md), which does not depend on the setting.
  - Outer cancellation (such as losing a race) stops them and runs their defers.
  - Inside a spawned task they are cancelled when that task ends.

## Observed behaviour
The following hold in a UEFN live session (v44.00, VerseVM).
- The remaining arms run while the current task continues.
- When a spawned task ends right after rush, the remaining arm stops.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

Ping(Delay:float, Id:int)<suspends>:int =
    Sleep(Delay)
    Id

# Uses the Id that returns first; the slower one keeps running
FirstReply()<suspends>:int =
    rush:
        Ping(0.5, 1)
        Ping(1.0, 2)
```

## Common mistakes
- Using rush at the end of a spawned task and expecting the rest to finish. [spawn](spawn.md) them instead.
- Expecting losing arms to stop as in [race](race.md).

## Related
- [race](race.md) / [sync](sync.md) / [branch](branch.md) / [spawn](spawn.md) / [suspends](suspends.md)
