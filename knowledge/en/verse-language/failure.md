# Failure, decides and rollback

> Summary: A Verse expression either returns a value or fails. Failable expressions are only allowed in failure contexts (`if` conditions, left of `or`, `not`, `for` parentheses, `<decides>` bodies and so on), and on failure the var writes made there are rolled back.
> Applies to: UEFN v44.00

## Syntax
```verse
F(X:int)<computes><decides>:int = ...      # a failable function
if (Y := F[X]):                            # called with square brackets
```

## Rules
### Failure contexts
| Place | Failable expressions |
|---|---|
| `if (...)` condition (also the `if:` form) | Allowed (at least one required, else V3513) |
| Left of `X or Y` | Allowed (the right side follows the outer context) |
| `not X`, `logic{}`, `option{}`, both sides of `and` | Allowed |
| `for (...)` parentheses | Allowed (failing elements are skipped) |
| Body of a `<decides>` function, `block{}` in an `if` condition | Allowed |
| `then` / `else` of `if`, `for` body, `case` arms, `block{}`, `profile` | Same as outside: allowed in a `<decides>` function, otherwise V3512 |
| Bodies of `loop`, `defer`, `spawn`, `branch` | Not allowed (V3512), even in a `<decides>` function |
| Field and constant initializers, class `block:`, parameter defaults | Not allowed (V3512) |
| Argument outside a failure context, `H(A[0])` | Not allowed (V3512) |

- Where it is not allowed, a nested `if (X := A[0]):` or `A[0] or 0` still works. The exception is field and constant initializers: binding a failable result to a name (`X := A[0]`) is V3512 there, even in an `if` condition. Forms without a name, `A[0] or 0` or `if (A[0])`, compile.
- In a `<decides>` function, a failure in the parentheses of a `for` skips the element, while a failure in its body fails the whole `for` and the function.
- Calling a `<decides>` function as `F(X)` is V3511. `F[X]`, `A[I]`, `M[K]`, `X > 1` or `X?` outside a failure context is V3512.
- `if (true)` and `if (set N = 1)` are V3513, because nothing in the condition can fail.
- `<suspends>` and `<decides>` cannot be combined (V3656).
- `set X = A[5]` (failable right side) is not allowed (V3502); bind first, or make it unable to fail: `set X = A[5] or 0`.
- `set A[0] = 2` on an array or map element can itself fail. Write `if (set A[0] = 2) {}`.
- `return` inside an `if` condition is V3535, and `break` is V3658. For `return` in a `<decides>` function, see [decides](decides.md).

### Rollback
- Rolled back: local vars, class var fields, array elements and appends, map inserts and updates, replacing an object held in a var.
- Not rolled back: elapsed time and log output. Output from a failed condition may be prefixed `(Rolling Back)`.
- Moving a character with `TeleportTo`, or moving an entity, is undone in the same way ([rollback in failure contexts](../uefn/01_VerseLanguage/FailableRollback.md)).
- Writes made by the `block:` of an object created in the condition are undone too.
- However deep the call chain, all writes along the way are undone on failure.
- A `defer` registered before the failure does not run.
- Until the failure, the new values are visible: `N = 5` succeeds right after `set N = 5`.
- Only that failure context is undone. A failing inner `if` leaves the successful writes of the outer one.
- Writes inside `for` parentheses are rolled back per element.
- A runtime error (`Err()`, converting an oversized value) is not a failure: the program stops instead of taking `else`.

### Relation to effects
- A function with only `<decides>` is still no_rollback ("cannot be undone on failure") and cannot be called from `if` (V3512). Add `<computes>`, `<reads>` or `<transacts>` ([effects](effects.md)).
- Functions with no specifier, `spawn` and `<suspends>` functions cannot be called in a failure context; get the result first, then test it.
- `GetTargets()` in `for (X : GetTargets())` is in a failure context too. If it has no specifier, bind `Targets := GetTargets()` first.
- `then` / `else`, the body of a `for` and the right side of `or` are not part of the failure context, so they can call whatever the outside can.
- UEFN's `Print` is `<transacts>`, so it can appear in an `if` condition.

## Observed behaviour
- v44.00: after `if (set O.N = 5, 1 > 2) {}` the value is unchanged; array and map additions do not remain; `set` inside a `block` in a condition is undone.
- v44.00: a runtime error inside `if` stops instead of taking `else`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

inventory := class:
    var Gold:int = 150
    var Items:[]string = array{}

    # Everything is undone if any step fails
    Buy(Price:int, Item:string)<transacts><decides>:void =
        set Items += array{Item}
        set Gold -= Price
        Gold >= 0

failure_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Bag := inventory{}
        if (Bag.Buy[100, "sword"]):
            Print("bought")
        if (not Bag.Buy[100, "shield"]):
            Print("gold={Bag.Gold} items={Bag.Items.Length}")
```

## Common mistakes
- Expecting writes inside `not` to remain (they never do, whether the inner part succeeds or fails).
- Counting examined elements with `set N += 1` in a `for` filter (only successful ones remain).
- Expecting a failing inner `if` to undo the outer one. Put the conditions together or use a `<decides>` function.

## Related
[decides](decides.md) / [if](if.md) / [logic](logic.md) / [option](option.md) / [effects](effects.md) / [Rollback in failure contexts](../uefn/01_VerseLanguage/FailableRollback.md) / [Small idioms for failable expressions](../uefn/01_VerseLanguage/FailableIdioms.md)
