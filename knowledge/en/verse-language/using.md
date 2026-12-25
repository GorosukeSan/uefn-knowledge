# using

> Summary: `using` lets you write a module's names without qualification, at the top of a file. Inside a function, naming a local value lets you read its members by name alone.
> Applies to: UEFN v44.10

## Syntax
```verse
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
| Two modules in one `using { /A, /B }` | V3544 (one per `using`) |
| A path or module inside a function | V3669 (local variables only) |
| `Alias := import(...)` inside a function | V3502 (module level only) |
| `import(Util)`, not a path | V3509 |
| `using` of an unused module | No error |
| Two modules with the same name | V3588 where used, V3532 where defined |
| `using { C }` for a child module before `using { P }` for its parent | V3506 (put the parent first, or write `using { P.C }`) |
| `using` as a definition name | V3514 |

### Inside a function, `using{S}`
It works from that line on, within the same block. Besides reading fields, you can `set` a `var` field of S and call its methods by name alone. S may be a class, interface or struct value.

| Code | Result |
|---|---|
| Using a field name before the `using{S}` line | V3506 |
| `using{S}` in a `block:`, used after the block | V3506 |
| `using{D.S}`, anything but a variable name | V3669 (take `S := D.S` first) |
| `using` a variable declared with `var S` | V3669 (only variables without `var`, or parameters) |
| `using` the same variable twice | V3666 |
| `using` a value of the same class, or a parent class, inside a method | V3667 (it would clash with the object's own fields) |
| Two values with a field of the same name | V3588 where used (`S.A` works) |
| Defining a local with the same name | V3532 |

### In a file
- `using` applies only to its file; repeat it in each file.
- An `import` alias is used like `Alias.Sleep(1.0)`. `using { Alias }` also works.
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
