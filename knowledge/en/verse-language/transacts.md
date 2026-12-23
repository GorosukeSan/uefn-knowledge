# transacts

> Summary: The `<transacts>` effect specifier allows reading, writing and allocating state, and marks the function as rollback-capable (not no_rollback). It cannot be combined with `<computes>`, `<reads>`, `<writes>` or `<allocates>`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Name()<transacts>:int
c := class<transacts>:
```

## Where it can be used
- Functions and methods, classes and interfaces, function types. Classes and interfaces are treated as `<transacts>` when nothing is written.

## Rules
| Item | Detail |
|---|---|
| Allowed | Defining and reading `var`, `set`, constructing classes, `Print`, calling `<transacts>` / `<reads>` / `<computes>` functions |
| Not allowed | Calling a function with no specifier (no_rollback), `spawn{}`, calling a `<suspends>` function directly |
| With `<computes>` `<reads>` `<writes>` `<allocates>` `<converges>` | V3565 |
| `<transacts><transacts>` | V3565 |
| Override | A `<transacts>` parent may be narrowed. Adding it to a child of `<computes>` is V3532 / V3523 |

- No specifier means "`<transacts>` + no_rollback". Writing `<transacts>` removes no_rollback. Functions with no specifier can call `<transacts>` ones.
- Functions called from `if` conditions or a class `block:` need `<transacts>` (or `<reads>` / `<computes>`).
- Use it for functions that change state; `<reads>` if they only read, `<computes>` if they touch none. A public API cannot gain effects later.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

counter := class:
    var Total:int = 0

    # Writes state and can be rolled back
    Add(Amount:int)<transacts>:void =
        set Total += Amount

    # The subtraction is undone when the check fails
    TrySpend(Cost:int)<transacts><decides>:void =
        set Total -= Cost
        Total >= 0
```

## Common mistakes
- Forgetting it on a state-changing helper, so callers get V3512.
- Stacking `<reads><transacts>`.

## Related
- [effects](effects.md) / [reads](reads.md) / [writes](writes.md) / [allocates](allocates.md) / [computes](computes.md) / [decides](decides.md) / [failure](failure.md)
- [Compatibility after publishing](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
