# suspends

> Summary: `<suspends>` marks a function that can run across time and wait. Call it directly from another `<suspends>` function or start it with `spawn{}`. It cannot be called in a failure context or combined with `<decides>`.
> Applies to: UEFN v44.10

## Syntax
```verse
Name()<suspends>:int
Run(Callback()<suspends>:void)<suspends>:void
```

## Where it can be used
| Place | Allowed |
|---|---|
| Functions, methods, interface methods, function types | Yes (a `<suspends>` parameter also accepts a non-suspending function) |
| `class<suspends>` | No (V3512) |
| Your own constructor (`<constructor>`) | No (V3604) |

## Rules
| Code | Result |
|---|---|
| Direct call from a non-`<suspends>` function | V3512 |
| Combined with `<decides>` | V3656 |
| Called in an `if` condition | V3512 |
| `spawn{F()}` in a function with no specifier | Passes (V3512 inside a `<transacts>` function) |
| `Sleep`, `Await` on an event or `branch` in a `<suspends><transacts>` function | V3512 (all are no_rollback, "cannot be undone on failure") |
| Adding `<suspends>` in an override | V3532 / V3523 (removing it passes) |
| `sync` / `race` outside `<suspends>` | V3512 |

Places inside a `<suspends>` function:
| Place | Calling a `<suspends>` function |
|---|---|
| `then` / `else` of `if`, `for` body, `loop` body | Allowed |
| Right side of `A[0] or W()` | Allowed |
| `if` condition, `for (...)` parentheses, left of `or`, `not`, `logic{}`, `option{}` | V3512 |
| `defer` body, `profile` body | V3512 |

- `for (X : W())` is not allowed. Bind `Items := W()` first, then `for (X : Items)`.
- A call starts running immediately and continues to its first wait. If it never waits, it returns right away like an ordinary function. `spawn{}` also runs to the first wait before the next line.
- It only adds: other effects remain. A `<suspends>` function with nothing else is still no_rollback.
- `<computes><suspends>` is allowed.
- Use it for waiting, awaiting events or animations. To report success after waiting, return `logic` or `?t`.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Waits a moment and returns a value
CountDown(Seconds:float)<suspends>:int =
    Sleep(Seconds)
    1

Caller()<suspends>:void =
    Result := CountDown(1.0)
    if (Result > 0):
        Print("done")

# A plain function starts it with spawn
Start():void =
    spawn{ Caller() }
```

## Common mistakes
- Calling it directly in a condition. Store the result, then use `if`.
- Writing `<suspends><decides>`.

## Related
- [effects](effects.md) / [decides](decides.md) / [spawn](spawn.md) / [sync](sync.md) / [race](race.md) / [rush](rush.md) / [branch](branch.md)
- [Effect specifiers and no_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
