# reads

> Summary: The `<reads>` effect specifier allows reading mutable state such as vars. It does not allow writing or allocating.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Name()<reads>:int
Name()<reads><decides>:void
```

## Where it can be used
- Functions and methods, classes and interfaces, function types. Can be stacked as `<computes><reads>`.

## Rules
| Item | Detail |
|---|---|
| Allowed | Reading vars, calling `<computes>` / `<reads>` functions, `Sqrt` |
| `set` | V3512 |
| Defining a local `var` | V3512 |
| Constructing an ordinary class | V3512 (a `class<reads>` class can be constructed) |
| Calling a `<transacts>` function, `Print` | V3512 |
| Combined with `<transacts>` | V3565 |
| Overriding a `<computes>` parent with `<reads>` | V3532 / V3523 |

- `<reads>` is not no_rollback, so `if` conditions can call it.
- 279 places in the v44.10 digest, on readers such as `player.IsActive`.
- Use it for getters and checks that only read. A public API cannot gain effects later, so if it might read state, choose more than `<computes>`.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

score_board := class:
    var Points:int = 10

    # Reading a var needs reads
    GetPoints()<reads>:int =
        Points

    HasAtLeast(Goal:int)<reads><decides>:void =
        Points >= Goal

Check(Board:score_board)<transacts>:void =
    if (Board.HasAtLeast[5]):
        Print("{Board.GetPoints()}")
```

## Common mistakes
- Reading a var in a `<computes>` function (V3512).

## Related
- [effects](effects.md) / [computes](computes.md) / [writes](writes.md) / [transacts](transacts.md)
- [Compatibility after publishing](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
