# using

> Summary: `using` lets you write a module's names without qualification, at the top of a file. Inside a function, naming a local value lets you read its members by name alone.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
using { /Verse.org/Simulation }
using { Util }
using{Obj}
Alias := import(/Verse.org/Simulation)
```

## Rules
| Code | Result |
|---|---|
| Nonexistent path / module name | V3587 / V3506 |
| `using` inside a class body | V3537 |
| A path inside a function | V3669 (local variables only) |
| `using` of an unused module | No error |
| Two modules with the same name | V3588 where used, V3532 where defined |
| A child module written before its parent | V3506 (`using { P.C }` at once also works) |
| `using` as a definition name | V3514 |

- `using` applies only to its file; repeat it in each file (Official docs).
- An `import` alias is used like `Alias.Sleep(1.0)`.
- `Sleep` needs `/Verse.org/Simulation`; the type name `task` needs `/Verse.org/Concurrency`.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

settings := class:
    Delay:float = 0.5
    Count:int = 3

Wait(S:settings)<suspends>:int =
    using{S}
    # Delay and Count are read from S
    Sleep(Delay)
    Count
```

## Common mistakes
- Expecting a `using` in another file to apply.
- Forcing `using` when names clash. Qualify instead.

## Related
- [module](module.md) / [local](local.md)
- [Name resolution and modules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
