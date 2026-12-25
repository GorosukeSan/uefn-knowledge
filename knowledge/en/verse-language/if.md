# if

> Summary: `if` evaluates then when every failable expression in the condition succeeds, else otherwise. Changes made in a failed condition are rolled back. It can also produce a value.
> Applies to: UEFN v44.10

## Syntax
```verse
if (A > 0) then 1 else 0           # one line
if (A > 0) { 1 } else { 0 }        # braces; one-line `if (A > 0): 1` is V3100
if (A > 0):                        # indented
    ...
else if (A < 0):
    ...
if:                                # one condition per line
    X := Values[0]
    X > 0
then:
    ...
```

## Rules
### Condition
- Evaluated left to right, stopping at the first failure. `or` skips the right side when the left succeeds.
- A condition with no failable expression is V3513 (`if (true)`, a bare `logic`; write `X?`).
- One failable expression is enough, so a bare `logic` next to another condition is not reported: `if (A > 0, Flag)` compiles and enters then even when `Flag` is `false`. Write `Flag?`.
- `if (A > 0)` with no body is V3100. Calling a `<decides>` function as `G(A)` is V3511.
- `<suspends>` functions cannot be called (V3512); they can in then.
- A function with only `<decides>` cannot be called either (V3512). Add `<transacts>` or `<computes>` to it ([decides](decides.md)).
- A `set` in the condition requires the enclosing function to have the `<transacts>` effect. A function with no specifier has it by default; a `<computes>` or `<reads>` function gives V3512.

### Rollback
- When the condition fails, every `set` in it (arrays and maps included) is undone.
- With `or`, only the failed left side is undone; changes of the successful side remain.
- Changes inside `not` never remain.
- then / else are not failure contexts: a `set` in then stays, and a bare `A[0]` is V3512.
- Exception: when the `if` itself is in a failure context (such as a `<decides>` function body), `A[0]` is allowed in then / else. Its failure does not go to else; it fails the surrounding context.

### Bindings and values
- Names bound with `:=` in the condition are visible only in then (V3506 in else, in an `else if` condition, or after). Later expressions of the same condition can use them.

| Condition | Result |
|---|---|
| `if (X := A[0], X > 1)` | OK |
| `if (X := A[0] or A[1])` | OK; `X` is the value of the side that succeeded first |
| `if (X := A[0] and X > 1)` | V3502; separate with `,` |
| `if ((X := A[0]) or (X := A[1]))` | Using `X` in then is V3506 |
| `if (not (X := A[0]))` | Using `X` in then is V3506 |
| `if (X := A[0])` when `X` exists outside | V3532; use another name |

- An `if` without else has value `void` (returning it as `:int` is V3510). An `else if` chain without a final else is also V3510.
- int in then and float in else gives type `comparable` (returning it as `:int` is V3510).
- A side that ends in `return` or `break` yields no value, so the other side decides the type.
- The result is a value, not a variable: `set (if (C?) then A else B) = 9` does not change `A` or `B`. `set` inside then and else instead.

```verse
FirstPlusOne(Values:[]int):int =
    X := if (Y := Values[0]) then Y else return -1
    X + 1
```

## Observed behaviour
- v44.00: after `if (set O.N = 1, set O.N += 10, O.N > 100) {}` the value is unchanged.
- v44.10: `else if` chains and value-producing `if`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

if_demo_device := class(creative_device):
    # Twice the first element, or 0 when empty
    DoubleFirst(Values:[]int):int =
        if (X := Values[0]) then X * 2 else 0

    Grade(Score:int):string =
        if (Score >= 80):
            "A"
        else if (Score >= 50):
            "B"
        else:
            "C"

    OnBegin<override>()<suspends>:void =
        Print(Grade(DoubleFirst(array{30})))
```

## Common mistakes
- Writing `if (Flag)`, or `if (A > 0, Flag)`, which compiles but ignores `Flag`.
- Returning different types from then and else.
- Using a condition binding in `else`.

## Related
[failure](failure.md) / [decides](decides.md) / [case](case.md) / [then_else](then_else.md) / [logic](logic.md)
