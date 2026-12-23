# defer

> Summary: `defer` schedules an expression to run when the enclosing block is left, whether normally, by `return`, `break` or cancellation; several run last-written first. Waiting, failing and `return` / `break` are not allowed inside.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
defer { set Busy = false }
defer:
    set Busy = false
```

## Rules
### Placement and limits
| What you write | Result |
|---|---|
| `defer` as the last expression of a block | V3567 (needs following expressions) |
| `defer` inside an `if` condition | V3567 |
| `defer` at module level | V3560 |
| A `<suspends>` call inside | V3512 |
| A bare failable expression inside | V3512 (wrap it in `if`) |
| `return` / `break` inside | V3566 |
| `spawn{}` or nested `defer` inside | Allowed |

### Order and timing
- `defer`s of one block run last-in, first-out.
- They run when their own block is left: inner blocks first, and once per iteration in `loop` / `for` bodies.
- The `return` value is determined before `defer` runs (changing data in `defer` does not change it).
- If you `return` before reaching the `defer` line, it was never scheduled and does not run.
- The `defer` of a side cancelled by losing a `race` runs.
- A runtime error stops the whole program; whether scheduled `defer`s run then is `Unverified`.

### Sessions without the Verse VM
In sessions that do not use the Verse VM (BPVM), a function-scope `defer` may not run on cancellation by `race` (`Source-read`; not checked in UEFN). Test it live if cleanup on cancellation relies on `defer`.

## Observed behaviour
- `Verified` (v44.10): the `return` value is fixed before `defer`; in a `for` it runs each iteration, last written first.
- `Verified` (v44.00): the `defer` of a losing `race` arm runs, at function or block scope, including two calls deep (Verse VM sessions).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

busy_flag := class:
    var Busy:logic = false

defer_demo_device := class(creative_device):
    Flag:busy_flag = busy_flag{}

    # Busy is reset even when cancelled
    Work()<suspends>:void =
        set Flag.Busy = true
        defer { set Flag.Busy = false }
        Sleep(1.0)

    OnBegin<override>()<suspends>:void =
        race:
            Work()
            Sleep(0.5)
        if (not Flag.Busy?):
            Print("released")
```

## Common mistakes
- Calling `Sleep` or `Await` inside `defer`; `spawn` cleanup that must wait.
- Placing `defer` after an early `return`.

## Related
[return](return.md) / [race](race.md) / [spawn](spawn.md) / [branch](branch.md) / [suspends](suspends.md) / [DeferCleanup](../uefn/01_VerseLanguage/DeferCleanup.md)
