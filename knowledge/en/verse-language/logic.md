# logic (the logic type, `and` / `or` / `not`, `X?`)

> Summary: `logic` is the two-valued type `true` / `false`. `and` / `or` / `not` do not combine logic values; they combine expressions that can fail. Use `L?` to test a logic value and `logic{...}` to turn success or failure into a value.
> Applies to: UEFN v44.00

## Syntax
- Values: `L:logic = true`, `var Done:logic = false`. As a condition: `if (L?)`, `if (not L?)`.
- Failure to value: `logic{X > 0}`, `logic{F[X]}`.
- A class logic field without a default gives V3600 if no value is passed at construction.
- It can be a named parameter default (`F(?Flag:logic = false)`).

## Rules
| Code | Result |
|---|---|
| `if (L)` | V3513 (write `L?`) |
| `L?` outside a [failure context](failure.md) such as an `if` condition | V3512 |
| `N?` on an int | V3509 (`?` takes logic and option only) |
| `L:logic = 1 > 0` | V3512 + V3509 (write `logic{1 > 0}`) |
| `logic{1}` (nothing that can fail) | V3513 |
| `L and L`, `not L` (no `?`) | V3513 |
| `L < false` (ordering) | V3509 |
| `"{L}"`, `ToString(L)` | V3509 (the v44.00 digest has no conversion to string) |
| `I:int = L` | V3509 |
| `case (L)` with only `true` and `false`, outside a failure context | V3512 (`_ =>` is required) |

- The result of `and` / `or` / `not` is success or failure, so it is itself an expression that can fail. If the right side cannot fail (`X or value`), the whole cannot fail either.
- Binding strength: comparison > `not` > `and` > `or`. `not 1 > 2` is `not (1 > 2)` ([precedence table in The Book of Verse](https://verselang.github.io/book/04_operators/#precedence)).
- Evaluation short-circuits. `,` and `and` skip the right side when the left fails; `or` skips it when the left succeeds.
- The left side of `and` / `or` and the operand of `not` must be able to fail. The right side does not have to.
- The value of `X and Y` is the right value; the value of `X or Y` is the successful one. Different types join to a common type.
- The value of a comparison is its left operand (`3 > 2` gives 3). The value of `not X` is `false` even when it succeeds ([not](not.md)).
- When the left of `or` fails, its writes are rolled back before the right side runs.
- Writes inside `not X` never remain, whether X succeeds or fails. `logic{X}` keeps writes on success and rolls them back on failure.
- logic is comparable: `=` / `<>` work and it can be a map key.

## Observed behaviour
Results of a UEFN live session (v44.00, VerseVM):
- A `set` on the failing left side of `or` is already undone when the right side reads it.
- A `set` inside `not` does not remain, whether the inside succeeds or fails.
- `F[] or F[]` calls once when the left succeeds; `F[] and F[]` calls twice.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

# Exclusive or of two conditions
Xor(A:logic, B:logic)<computes>:logic =
    logic{(A? and not B?) or (B? and not A?)}

Describe(L:logic)<computes>:string =
    if (L?) then "true" else "false"

Run()<transacts>:void =
    Print(Describe(Xor(true, false)))
```

## Common mistakes
- Calling a "modify and return logic" function as `if (F()?)` rolls the modification back when it returns false. To keep it, take `R := F()` outside the condition, then `if (R?)`.
- Calling something inside `not` just to learn whether it succeeded also discards its effects on success. Take `Ok := logic{F[]}` first.
- To compute with logic values, wrap them: `logic{A? and B?}`.
- `O?` (option) yields a value; `L?` (logic) only succeeds or fails.

## Related
- [false / true](false_true.md) / [and](and.md) / [or](or.md) / [not](not.md) / [option](option.md) / [failure](failure.md)
