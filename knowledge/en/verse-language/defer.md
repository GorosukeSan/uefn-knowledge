# defer

> Summary: `defer` schedules an expression to run when the enclosing block is left, whether normally, by `return`, `break` or cancellation; several run last-written first. Waiting, failing and `return` / `break` are not allowed inside.
> Applies to: UEFN v44.10

## Syntax
```verse
defer { set Busy = false }
defer:
    set Busy = false
```

## Rules
### Placement and limits
| What you write | Result |
|---|---|
| `defer` as the last expression of a function, or last inside a final `block`, `case`, `for`, or `if` with `else` | V3567 (needs following expressions) |
| `defer` last in a `branch`, or in a `block:` arm of `race` etc. | V3567 |
| `defer` last in the then of an `if`, a `block` or a `loop` body in mid-function | Compiles, but the block is left at once, so it runs there |
| `X := defer{...}`, on the right of `and` / `or`, or `if (A > 0, defer{...})` | V3567 |
| `defer` as one line of an `if:` condition | Compiles; runs after then when the condition succeeds |
| Empty `defer:` | Warning V2001 (also appears when the indentation is missing) |
| `defer` at module level | V3560 |
| A `<suspends>` call inside | V3512 |
| A bare failable expression inside | V3512 (wrap it in `if`) |
| `return` / `break` inside | V3566 (`break` out of a `loop` written inside the `defer` is fine) |
| `branch` inside | V3512 (use `spawn`) |
| `spawn{}` or nested `defer` inside | Allowed (`spawn` is V3512 in a `<transacts>` function) |
| Using a variable defined after the `defer` | V3506 |

### Order and timing
- `defer`s of one block run last-in, first-out.
- They run when their own block is left: inner blocks first, and once per iteration in `loop` / `for` bodies.
- The `return` value is determined before `defer` runs (changing data in `defer` does not change it).
- If you `return` before reaching the `defer` line, it was never scheduled and does not run.
- When a later expression fails in a `<decides>` function or an `if` condition, the `defer` does not run: failure undoes its scheduling together with the changes made so far.
- The `defer` of a side cancelled by losing a `race` runs. In sessions that do not use the Verse VM, it does not run if the side was waiting in a `race`, `sync` or `rush` written in the same function as the `defer` (v44.10). Move that `race` into its own function (section 4 of [Centralizing cleanup with defer](../uefn/01_VerseLanguage/DeferCleanup.md)).

```verse
TryUse(Flag:busy_flag, Count:int)<transacts><decides>:void =
    set Flag.Busy = true
    defer { set Flag.Busy = false }
    Count > 0       # on failure the defer does not run; Busy returns to its old value
```

## Observed behaviour
- v44.10: the `return` value is fixed before `defer`; in a `for` it runs each iteration, last written first.
- v44.00: the `defer` of a losing `race` arm runs, at function or block scope, including two calls deep (Verse VM sessions).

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
[return](return.md) / [race](race.md) / [spawn](spawn.md) / [branch](branch.md) / [suspends](suspends.md) / [Centralizing cleanup with defer](../uefn/01_VerseLanguage/DeferCleanup.md)
