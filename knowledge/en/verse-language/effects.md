# Effect specifiers

> Summary: Effect specifiers define which effects a function body may have. Calls or writes with effects the caller lacks are V3512. A function with no specifier is `<transacts>` plus no_rollback.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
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

[decides](decides.md) (may fail) and [suspends](suspends.md) (may wait) are added on top. [predicts](predicts.md) is client-side predicted execution and can only write `<predicts>` vars.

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
- A function with no specifier may call `<transacts>` ones. The reverse (from `<transacts>` or a failure context) is V3512.
- A function with only `<decides>` / `<suspends>` keeps no_rollback. Pair `<decides>` with `<computes>`, `<reads>` or `<transacts>`.
- `spawn{}` inside a `<transacts>` function is V3512.
- A `<computes>` function can be passed for a `<transacts>` function type; not the reverse (V3509).
- An override may narrow effects but not widen them ([override](override.md)).
- Specifier order does not matter. Effects are decided at type-check time.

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

## Related
[computes](computes.md) / [reads](reads.md) / [writes](writes.md) / [allocates](allocates.md) / [transacts](transacts.md) / [converges](converges.md) / [decides](decides.md) / [suspends](suspends.md) / [predicts](predicts.md) / [failure](failure.md) / [EffectSpecifiersAndNoRollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
