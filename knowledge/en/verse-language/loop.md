# loop

> Summary: `loop` repeats its body and is left with `break` or `return`. A loop with neither an exit nor a suspending expression is a compile error (V3579).
> Applies to: UEFN v44.00

## Syntax
| Form | Result |
|---|---|
| `loop:` + indented body, `loop { break }` | OK |
| `break` outside a loop | V3581 |
| `break 1` (with a value) | V3508 |
| Loop with no exit and no async expression | V3579 |
| `loop:` with only `Sleep(1.0)` (in a `<suspends>` function) | OK (no break needed) |
| `loop:` with only `E.Await()` | OK |
| `loop:` with only `spawn{G()}` | V3579 (spawn does not count as waiting) |
| `if (break) then {}` | V3658 (not allowed in a failure context) |
| `defer { break }` in a loop | V3566 |
| `branch` or `rush` in a loop | V3552 (`race` and `sync` are allowed) |
| Outer loop whose only `break` is in an inner loop | V3579 (the outer one needs its own exit or wait) |
| `break` in a `race` arm | V3581 (does not reach the outer loop) |

## Rules
- A loop's value is `void` (`X := loop { break }` passes). To carry a value out, `set` an outer `var`, then `break`. A loop left by `break` as the last expression of an `:int` function is V3510; write the value after it.
- A loop left only by `return` needs no value after it. Code there is unreachable (warning V2000).
- `break` leaves only the innermost loop. It can be used from `if`, `case` arms and `for` bodies; inside `for` it leaves the surrounding loop.
- `return` leaves the loop and the function.
- The body is not a failure context. Even in a `<decides>` function, a bare `A[I]` in the body is V3512. Put it in an `if` condition.
- A loop itself needs no `<suspends>`; calling `Sleep` inside does.
- A `defer` in the body runs at the end of every iteration.
- A loop whose only `break` has a condition that never holds compiles and never stops (V3579 only checks that an exit exists). Likewise, with a `Sleep` only inside an `if`, iterations where the condition fails do not wait.
- When another `race` arm finishes first, a waiting loop is cancelled.

## Observed behaviour
- When a `race` arm that is a loop with `defer` loses, the defer of the cancelled iteration runs in addition to the per-iteration ones (v44.00).

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

CountTo3()<transacts>:int =
    var I:int = 0
    loop:
        set I += 1
        if (I >= 3) then break
    I
```

Write per-frame work as `loop:` + `Sleep(0.0)`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

ticker := class:
    var Ticks:int = 0

    Run()<suspends>:void =
        loop:
            set Ticks += 1
            if (Ticks >= 100) then break
            # Wait for the next update
            Sleep(0.0)

    Start():void =
        spawn{ Run() }
```

## Related
- [for](for.md) / [break](break.md) / [continue](continue.md) / [race](race.md) / [defer](defer.md) / [failure](failure.md)
