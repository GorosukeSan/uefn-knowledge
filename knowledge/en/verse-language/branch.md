# branch

> Summary: `branch:` starts its body as a child task running alongside the caller and continues without waiting. Use it for work that only runs alongside the rest of the function, and [spawn](spawn.md) for work that must outlast the function. Whether it stops when the function ends depends on the "Use Verse VM" session option. It returns no value and is not allowed in loops.
> Applies to: UEFN v44.00

## Syntax
```verse
branch:
    Blink()            # a <suspends> call; several statements are also allowed
```

## Where it can be used
- Inside a `<suspends>` function. Not in a `<transacts><suspends>` function (V3512).

## Rules
| What you write | Result |
|---|---|
| One `<suspends>` call, or several statements containing an async expression | Compiles |
| `X := branch: ...` | Compiles (type `any`; no useful value) |
| Only an immediate expression | V3538 |
| Empty body | V3539 |
| `branch` inside `for` or `loop` | V3552, even with a `block` or `race` in between |
| `return` inside, or `break` outside any loop written inside | V3556 |
| `break` out of a `loop` written inside | Compiles |
| In a non-`<suspends>` function | V3512 |

- The body runs immediately up to its first wait, then execution continues after the `branch`.
- When the task ends or is stopped (for example by losing a `race`), the body is cancelled and its `defer` runs.
- When the enclosing function ends before the task does, the result depends on "Use Verse VM" (see [When it stops](#when-it-stops)).
- Failure is not allowed in the body. A bare failable expression such as `A[3]` is V3512; put it in an `if` condition.
- Unlike [spawn](spawn.md) (not stopped by the caller's cancellation, a single call only), `branch` is a child of the current task and can contain a block.
- If you need the result, `spawn` and `Await()`, or use [sync](sync.md).

## When it stops
What happens when the function containing `branch` ends first depends on "Use Verse VM" in Session Options (v44.10).

| Situation | Off | On |
|---|---|---|
| The function containing `branch` ends | Stops | Keeps running while the caller's task continues |
| The caller's task ends | Stops | Stops |
| The caller loses a `race` | Stops | Stops |
| Started with `spawn` instead of `branch` | Runs to the end | Runs to the end |

- Whenever it stops, its `defer` runs with either setting.
- To get the same behaviour with both settings, rely neither on it stopping at the end of the function nor on it continuing. Start work that must continue with `spawn`, and put work that must stop at a set point in a `race`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

blink_demo_device := class(creative_device):
    Blink()<suspends>:void =
        loop:
            Print("blink")
            Sleep(0.5)

    # Blinking stops when this task stops
    RunRound()<suspends>:void =
        branch:
            Blink()
        Sleep(10.0)
        Print("round over")

    OnBegin<override>()<suspends>:void =
        RunRound()
```
`OnBegin` ends right after `RunRound`, so the blinking stops at 10 seconds with "Use Verse VM" on or off. If more work follows `RunRound`, race the blinking against the wait instead. The blinking is then cancelled at 10 seconds with either setting.

```verse
RunRound()<suspends>:void =
    race:
        Blink()
        Sleep(10.0)
    Print("round over")
```

## Common mistakes
- Assuming it always stops, or always continues, when the function containing it returns (this depends on "Use Verse VM").
- Writing it in a loop (V3552). Move it into a `<suspends>` function, or branch once and loop inside.

## Related
[spawn](spawn.md) / [race](race.md) / [rush](rush.md) / [sync](sync.md) / [suspends](suspends.md) / [defer](defer.md) / [Using race / sync / branch and where they bite](../uefn/01_VerseLanguage/RaceSyncBranch.md)
