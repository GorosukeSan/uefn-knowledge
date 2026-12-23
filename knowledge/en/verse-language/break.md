# break

> Summary: `break` leaves a `loop`. It cannot return a value and cannot be used to leave a `for` early (V3581).
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
loop:
    if (Done[]):
        break
```

## Rules
- `break` outside a `loop`, or in a `for` that is not inside a `loop`, is V3581. If the `for` is inside a `loop` it compiles and leaves the `loop`.
- `break 1` (with a value) is V3508.
- `break` in the condition itself (failure context) is V3658. It is fine in the `if` body.
- In nested loops only the inner `loop` is left. `break` in a `case` arm or `block` leaves the enclosing `loop`.
- Inside `defer` it is V3566, inside `spawn` V3551. A `race` arm cannot break out of an outer `loop` (V3581).
- The current iteration's `defer` still runs.
- A `loop` without a wait, `break` or `return` is V3579. `break` cannot be used as a definition name (V3514).

## Observed behaviour
- `Verified` (v44.10): only the inner loop is left, and `defer` runs.
- `Build-verified` (v44.10): `break` in a `for` is V3581.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

break_demo_device := class(creative_device):
    # Smallest power of two that is at least Target
    NextPowerOfTwo(Target:int)<transacts>:int =
        var Power:int = 1
        loop:
            if (Power >= Target):
                break
            set Power *= 2
        Power

    OnBegin<override>()<suspends>:void =
        Print("next={NextPowerOfTwo(20)}")
```

## Common mistakes
- Writing `break` in a `for`. Move the condition into the `for` parentheses, or split into a function and [return](return.md).
- Trying to return a value with `break`; store it in a `var` first.

## Related
[loop](loop.md) / [for](for.md) / [return](return.md) / [defer](defer.md) / [continue](continue.md)
