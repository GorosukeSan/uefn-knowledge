# module (namespace)

> Summary: `name := module:` groups definitions. A folder containing `.verse` files is also a module. A module is not a value, so it cannot be a variable or argument.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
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

- The folder holding `.verse` files names the module; files in one folder need no import.
- A folder name starting with a digit gives V3005 (checked on v43.00).
- Two modules that `using` each other passed the type check, but the official documentation forbids circular imports. Do not assume UEFN accepts it.
- v44.00 added a `UI` submodule to `/Verse.org/SceneGraph`, which makes your own `UI` folder ambiguous (V3588, checked in a v44.00 build).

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
- Naming a module after a standard name such as `Round` or `UI` (V3588 / V3532).

## Related
- [using](using.md) / [external](external.md) / [public](public.md) / [internal](internal.md)
- [Name resolution and modules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
