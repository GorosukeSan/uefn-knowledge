# return

> Summary: `return` leaves the function immediately with a value. Without it, the last expression of the body is the result. It cannot be used in failure contexts or inside `spawn` / `branch` / `defer`.
> Applies to: UEFN v44.00

## Syntax
| Code | Result |
|---|---|
| Last expression of the body | Becomes the result |
| `if (A > 0) then return 1`, then `0` on the next line | Early exit |
| `return` with no value in a void function | OK |
| No value, or wrong type, in an int function | V3510 |
| `return 3` in a void function | Warning V2002 (the value is discarded) |
| Expressions after `return` | Warning V2000 |
| `return (1, 2)` for a tuple | OK (`return 1, 2` is V3534) |
| Inside a `for`, `race`, `rush` or `sync`, or a call argument, whose value is the function's result | V3534 |
| In an `if` condition, `for` parentheses or `option{}` | V3535 |
| Outside a function (in a class `block:` or an initial value) | V3548 (a bare `return` directly in a module or class is V3560) |
| `spawn { return 1 }` / in `branch:` / in `defer` | V3551 / V3556 / V3566 |

## Rules
- A `<decides>` function body is a failure context, so `return` is allowed only in tail position (arms of a final `case` are fine). A `return` in a middle `if` is V3535, and so is `if (X = 0) { return }` without else even as the last expression. To return from the middle, make `if … then … else …` the last expression. In functions without `<decides>`, a `return` in the middle is fine.
- `return A[0]` is allowed in a `<decides>` function and fails the function when `A[0]` fails. Elsewhere it is V3512.
- The last expression supplies the result, so `return` inside a final `for`, `race`, `rush` or `sync` is V3534. Put a value after it. A final `if`, `case` or `block` may contain `return`, and void functions do not have this restriction.
- `return` inside a `loop` in `defer` / `branch` gives the same error as directly inside them.
- `return` inside `for` or `loop` leaves the loop and the function.
- `return` in a `race` or `sync` arm leaves the function and cancels the other arms.
- The value is fixed before defers run; changes made in defer are not included ([defer](defer.md)).
- To report failure, write a failing expression instead of `return` ([failure](failure.md)).

## Observed behaviour
- `return 3` in a `race` arm leaves the function in a UEFN live session (v44.00).

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

# Returns the first negative number, or 0
FirstNegative(A:[]int)<transacts>:int =
    for (X : A):
        if (X < 0) then return X
    0
```

Returning from a `race` arm needs a value after the `race`:
```verse
WaitOrGiveUp()<suspends>:int =
    race:
        block:
            Sleep(1.0)
            return 1
        Sleep(5.0)
    0
```

## Related
- [loop](loop.md) / [break](break.md) / [decides](decides.md) / [failure](failure.md) / [race](race.md)
