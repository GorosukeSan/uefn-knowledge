# module (namespace)

> Summary: `name := module:` groups definitions. A folder containing `.verse` files is also a module. A module is not a value, so it cannot be a variable or argument.
> Applies to: UEFN v44.10

## Syntax
```verse
Name<public> := module:
    Value<public>:int = 1
    Child<public> := module:
        Other<public>:int = 2
```

Users either write `using { Name }` ([using](using.md)) or `Name.Definition` with a dot.

## Rules
| Item | Result |
|---|---|
| What the body may contain | Definitions only (an expression such as `Print("x")` is V3585) |
| Data definitions | A type is required (`Limit<public> := 100` is V3547) |
| Module-level `var` | `weak_map` only (others are V3502) |
| Using a module as a value | V3502 |
| Defining inside a class or function | V3502 (a module inside a module is fine) |
| Definition without a specifier | internal; referencing from outside is V3593 |
| Dotted access without using | Passes |
| Only the `(M:)F` qualifier | V3506 without using |
| Aliasing with `n := m` | V3502 (use `Alias := import(/path)`, see [using](using.md)) |
| The same module name twice in one file, or a name inside that is also defined outside | V3532 |

Right-hand side of a module-level constant:

| Code | Result |
|---|---|
| Literals, arithmetic `1.0 * 2.0`, arrays, maps, options | Passes |
| A constant written earlier, `B:int = A + 1` | Passes |
| A constant written later | V3502 |
| A function call, `A:int = F()` or `Sqrt(4.0)` | V3582 (also for `<computes>` functions) |
| A string with interpolation, `"a{1}"` | V3582 (`"a" + "b"` passes) |
| An instance of a `class<computes>` or `struct<computes>`, `A:c = c{}` | Passes |
| An instance of a class or struct with no effect specifier | V3512 |
| A failable expression, `A[0]`, or int division `1 / 2` | V3512 |

If a value has to be computed by a function, make it a function and call it where needed.

- The folder holding `.verse` files names the module; files in one folder need no import.
- A folder name starting with a digit gives V3005.
- Two modules that `using` each other passed the type check, but the official documentation forbids circular imports. Do not assume UEFN accepts it.
- The standard API has several modules named `UI`. In a file with `using { /Verse.org/Input }` or `using { /UnrealEngine.com/Temporary }`, your own `UI` is ambiguous (V3588). `using { /Verse.org/SceneGraph }` gives the same error in a UEFN build. Write it from the parent module, `using { Parent.UI }` ([Name resolution and modules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

scoring := module:
    Limit<public>:int = 100

    Clamp<public>(Value:int)<computes>:int =
        if (Value > Limit):
            Limit
        else:
            Value

# Dotted access works without using
Run()<transacts>:int =
    scoring.Clamp(250)
```

## Common mistakes
- A data definition without a type (V3547).
- Forgetting `<public>` (V3593).
- Naming a module after a standard function such as `Round` (V3532), or `UI` (V3588 where it is used).

## Related
- [using](using.md) / [external](external.md) / [public](public.md) / [internal](internal.md)
- [Name resolution and modules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
