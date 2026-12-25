# Effect specifiers

> Summary: Effect specifiers define which effects a function body may have. Calls or writes with effects the caller lacks are V3512. A function with no specifier is `<transacts>` plus no_rollback.
> Applies to: UEFN v44.10

## Syntax
```verse
Name()<reads><decides>:int
c := class<computes>:
```

## Rules
### Overview
| Specifier | Read var | `set` | Allocate | Fail | Wait |
|---|---|---|---|---|---|
| [computes](computes.md) | No | No | No | No | No |
| [reads](reads.md) | Yes | No | No | No | No |
| [writes](writes.md) | No | Not alone | No | No | No |
| [allocates](allocates.md) | No | No | Yes | No | No |
| [transacts](transacts.md) | Yes | Yes | Yes | No | No |
| [converges](converges.md) | No | No | No | No | No |
| none | Yes | Yes | Yes | No | No |

[decides](decides.md) (may fail) and [suspends](suspends.md) (may wait) are added on top. [predicts](predicts.md) is client-side predicted execution.

With no specifier, a function is `<transacts>` plus no_rollback ("cannot be undone on failure"), so [failure contexts](failure.md) such as an `if` condition cannot call it. Classes, structs and interfaces are `<transacts>`.

### Combinations
| Combination | Result |
|---|---|
| Two of `<computes>` `<converges>` `<transacts>` | V3565 |
| `<reads>` `<writes>` `<allocates>` with `<transacts>` | V3565 |
| Among `<reads>` `<writes>` `<allocates>` | Allowed |
| The same specifier twice | V3565 |
| `<decides>` with `<suspends>` | V3656 |
| `<varies>` | V3565 (removed; use `<reads><allocates>`) |
| `<no_rollback>` | Cannot be written (V3506); it comes from having no specifier |

### Calling rules
A function can only call functions whose effects fit inside its own.

| Caller \ Callee | none | transacts | reads | writes | allocates | computes |
|---|---|---|---|---|---|---|
| none | Yes | Yes | Yes | Yes | Yes | Yes |
| `<transacts>` | V3512 | Yes | Yes | Yes | Yes | Yes |
| `<reads>` | V3512 | V3512 | Yes | V3512 | V3512 | Yes |
| `<writes>` | V3512 | V3512 | V3512 | Yes | V3512 | Yes |
| `<allocates>` | V3512 | V3512 | V3512 | V3512 | Yes | Yes |
| `<computes>` | V3512 | V3512 | V3512 | V3512 | V3512 | Yes |

- Stacked specifiers add up: `<reads><allocates>` covers both. `<reads><writes><allocates>` is the same set as `<transacts>`.
- A failure context does not add effects. In a `<computes>` function, calling a `<transacts><decides>` function is V3512 even in an `if` condition.
- A function with no specifier may call `<transacts>` ones. The reverse (from `<transacts>` or a failure context) is V3512.
- A function with only `<decides>` / `<suspends>` keeps no_rollback. Pair `<decides>` with `<computes>`, `<reads>` or `<transacts>`.
- `spawn{}` inside a `<transacts>` function is V3512.
- Specifier order does not matter. Effects are decided at type-check time.

### Function types
- A `<computes>` function can be passed for a `<transacts>` function type; not the reverse (V3509). A `<decides>` or `<suspends>` parameter also accepts a function without it.
- A function type with no specifier also has no_rollback, so calling it from a `<transacts>` function is V3512. Write the specifier on the parameter type.

```verse
# NG: V3512. G has a type with no specifier
Use(G():int)<transacts>:int =
    G()
```

```verse
Use(G()<transacts>:int)<transacts>:int =
    G()
```

### Overrides
An override may narrow effects but not widen them ([override](override.md)). Widening makes it a different function (V3532 and V3523).

| Parent to child | Result |
|---|---|
| none to `<transacts>` / `<computes>` | Compiles |
| `<transacts>` to `<reads>` / `<computes>` | Compiles |
| `<transacts><decides>` to `<transacts>` | Compiles |
| `<suspends>` to none / `<transacts>` | Compiles |
| `<transacts>` to none | V3532 / V3523 |
| `<computes>` to `<reads>`, `<reads>` to `<allocates>` | V3532 / V3523 |
| `<computes><decides>` to `<decides>` | V3532 / V3523 |
| Adding `<decides>` / `<suspends>` | V3532 / V3523 |

Leaving the specifier out on the child widens the effects, because no specifier is the widest set.

### On classes
- The specifier on a class or struct covers construction (field defaults and `block:`), not its methods. A `class<computes>` can have a `<transacts>` method.
- Inheritance goes the other way from overrides: a child needs at least the effects of its parent. A `<transacts>` child of a `class<computes>` compiles; a `class<computes>` child of a class or interface with no specifier is V3512.

### Choosing
| Goal | Write |
|---|---|
| Pure computation | `<computes>` |
| Read state | `<reads>` |
| Change state | `<transacts>` |
| A check that may fail | `<computes><decides>` / `<reads><decides>` / `<transacts><decides>` |
| Wait | `<suspends>` |

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

stock := class:
    var Count:int = 0

    # Read only
    Get()<reads>:int =
        Count

    # Writes
    Add(Delta:int)<transacts>:void =
        set Count += Delta

    # The write is rolled back on failure
    TryUse()<transacts><decides>:void =
        set Count -= 1
        Count >= 0

effects_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Items := stock{}
        Items.Add(1)
        if (Items.TryUse[]):
            Print("used")
        if (not Items.TryUse[]):
            Print("empty, count={Items.Get()}")
```

## Common mistakes
- Calling a function with no specifier in an `if` condition (V3512).
- Writing only `<decides>`.
- Forgetting the specifier on an override of a `<transacts>` method.

## Related
[computes](computes.md) / [reads](reads.md) / [writes](writes.md) / [allocates](allocates.md) / [transacts](transacts.md) / [converges](converges.md) / [decides](decides.md) / [suspends](suspends.md) / [predicts](predicts.md) / [failure](failure.md) / [Effect specifiers and no_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
