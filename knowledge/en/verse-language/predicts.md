# predicts (client-side prediction)

> Summary: `<predicts>` marks prediction: code runs first on the device that pressed and the server confirms later. Usable in user code since UEFN v44.10. Reading and writing normal vars goes inside `dictate:`.
> Applies to: UEFN v44.10

## Syntax
```verse
Name()<predicts>:void
Name()<predicts><transacts>:logic
var X<predicts>:int = 0
item := struct<predicts>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| Functions (module-level, member, interface) | Yes |
| `struct<predicts>` | Yes |
| `class<predicts>` / `interface<predicts>` | No (V3565) |
| Member vars of a class | Yes |
| Struct fields, `X<predicts>:int` | Yes. A struct cannot have a `var` (V3607) |
| Module-level vars, local variables | No (V3604) |
| Parametric structs, functions, fields | No (V3502) |

## Rules
- v43-series compilers reject it (V3593).
- Outside `dictate:`, a `<predicts>` function cannot call your own functions that lack `<predicts>` (V3512). This includes `<transacts>`, `<reads>` and `<computes>` ones, so add `<predicts>` to the callee.
- Outside `dictate:` a normal var can neither be read nor `set` (V3512).
- Code inside `dictate:` runs only on the server, not on the client.
- `dictate:` returns no value. `X:int = dictate:` is V3509, and using it as the result of an `:int` function is V3510.
- An override may add `<predicts>`; removing it is V3532 / V3523.
- A function with only `<predicts>` is no_rollback ("cannot be undone on failure"), so calling it in an `if` condition is V3512. Add `<transacts>` to call it from `if`.
- `var X<predicts>` can be int, float, logic, enum, option, vector3, transform, class reference or struct. Arrays, maps and strings are V3502.
- 167 places in the v44.10 digest, including `Print`, math functions such as `Floor`, and transform reads and writes.
- Predicted code runs several times for one input. Put counting work in `dictate:`.

| In a `<predicts>` function | Outside `dictate:` |
|---|---|
| Local `var`s, parameters, module constants | Allowed |
| `Print`, math functions such as `Floor`, `GetComponent` | Allowed |
| Creating a `struct<predicts>` | Allowed |
| Creating your own class, an ordinary struct or `entity{}` | V3512 |
| `Sleep`, `spawn`, `GetSimulationElapsedTime` | V3512 |

All of them are allowed inside `dictate:`. In a function without `<suspends>`, `spawn` the `Sleep` there.

### Where prediction starts
- `<predicts>` functions run on the client when they are subscribed to an input event or to `TickEvents.PrePhysics` / `PostPhysics`.
- Called from a server loop or a device event, they run only on the server.

Use it to show the reaction to input early on the device (movement, visuals). Keep fairness-relevant work such as rewards and damage inside `dictate:`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

predicts_device := class(creative_device):
    var Score<public>:int = 0
    var Local<predicts>:int = 0

    OnHit<public>()<predicts>:void =
        # Written immediately on the client
        set Local += 1
        dictate:
            # Normal vars are only written inside dictate
            set Score += 1
```

## Common mistakes
- Reading a normal var outside `dictate:`.
- Forgetting `<transacts>` on your own `<predicts>` function that `if` calls.
- Counting `Print` lines of predicted code as one per input.

## Related
- [effects](effects.md) / [transacts](transacts.md)
- [Effect specifiers and no_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
