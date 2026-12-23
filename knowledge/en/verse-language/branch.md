# branch

> Summary: `branch:` starts its body as a child task running alongside the caller and continues without waiting. It returns no value, stops when the current task ends or is cancelled, and is not allowed in loops.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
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
| `branch` inside `for` or `loop` | V3552 |
| `return` inside | V3556 |
| In a non-`<suspends>` function | V3512 |

- The body runs immediately up to its first wait, then execution continues after the `branch`.
- The body keeps running after the enclosing function returns normally, as long as the same task continues.
- When the task ends or is stopped (for example by losing a `race`), the body is cancelled and its `defer` runs.
- Failure is not allowed in the body (`Source-read`).
- Unlike [spawn](spawn.md) (not stopped by the caller's cancellation, a single call only), `branch` is a child of the current task and can contain a block.
- If you need the result, `spawn` and `Await()`, or use [sync](sync.md).

## Observed behaviour
- `Verified` (v44.00): the body runs to the end after the function has returned.
- `Verified` (v44.00): a `branch` inside a spawned task is cancelled, running `defer`, when that task ends.
- `Verified` (v44.00): when the enclosing work loses a `race`, the body is cancelled.
- Stopping when tasks such as `OnBegin` end is `Unverified`.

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

## Common mistakes
- Assuming it stops when the calling function returns (it stops with the task).
- Writing it in a loop (V3552). Move it into a `<suspends>` function, or branch once and loop inside.

## Related
[spawn](spawn.md) / [race](race.md) / [rush](rush.md) / [sync](sync.md) / [suspends](suspends.md) / [defer](defer.md) / [RaceSyncBranch](../uefn/01_VerseLanguage/RaceSyncBranch.md)
