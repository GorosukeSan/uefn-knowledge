# return

> Summary: `return` leaves the function immediately with a value. Without it, the last expression of the body is the result. It cannot be used in failure contexts or inside `spawn` / `branch` / `defer`.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
| Code | Result |
|---|---|
| Last expression of the body | Becomes the result |
| `if (A > 0) then return 1`, then `0` on the next line | Early exit |
| `return` with no value in a void function | OK |
| No value, or wrong type, in an int function | V3510 |
| Expressions after `return` | Warning V2000 |
| Inside an argument, `G(return 1)` | V3534 |
| In an `if` condition or `for` parentheses | V3535 |
| `spawn { return 1 }` / in `branch:` / in `defer` | V3551 / V3556 / V3566 |

## Rules
- A `<decides>` function body is a failure context, so `return` is allowed only in tail position (arms of a final `case` are fine). A `return` in a middle `if` is V3535. To return from the middle, make `if … then … else …` the last expression. In `<computes>` functions without `<decides>` it works anywhere.
- `return` inside `for` or `loop` leaves the loop and the function.
- `return` in a `race` or `sync` arm leaves the function and cancels the other arms.
- The value is fixed before defers run; changes made in defer are not included ([defer](defer.md)).
- To report failure, write a failing expression instead of `return` ([failure](failure.md)).

## Observed behaviour
- `return 3` in a `race` arm leaves the function in a UEFN live session (v44.00) (Verified).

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

## Related
- [loop](loop.md) / [break](break.md) / [decides](decides.md) / [failure](failure.md) / [race](race.md)
