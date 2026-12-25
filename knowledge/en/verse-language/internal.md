# internal

> Summary: `<internal>` limits a definition to its module and child modules. It is the default for module-level definitions and for class and interface members.
> Applies to: UEFN v44.10

## Syntax
```verse
X<internal>:int = 1
token<public> := class<internal>:      # the type is visible but cannot be created outside
```

## Where it can be used
- Module-level definitions, class and interface members, `var` read/write access, and `class<...>`, `struct<...>`, `interface<...>` (who may construct, derive or implement).
- Not on struct fields (V3594). They are public when nothing is written.

## Rules
| Item | Result |
|---|---|
| Another file of the same module | Usable |
| Child module | Can use the parent's internals |
| Another module, or a parent using a child's internals | V3593 |
| Creating or deriving from a `class<internal>`, or implementing an `interface<internal>`, in another module | V3593 |
| Overriding a parent's internal member from another module | V3593 (mark it `<public>` or `<protected>` if outsiders implement it) |
| `var<internal> X<public>` | Readable outside, `set` is V3509 |
| A public function returning an internal type | V3593 |
| Type aliases, `a := c` | `<public>`, `<internal>` or `<scoped {...}>`. `<protected>` and `<private>` are V3594 |

- A `<private>` field without default in a `class<internal>` is V3593.
- For the other specifiers see [access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

store := module:
    # Visible as a type, but outsiders cannot construct it
    token<public> := class<internal>:
        Value<public>:int = 7

    MakeToken<public>()<transacts>:token =
        token{}

internal_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Token := store.MakeToken()
        Print("value={Token.Value}")
```

## Common mistakes
- Forgetting `<public>` on definitions used from other modules.
- Making a field with no default `<private>` in a `class<internal>` (V3593).

## Related
[public](public.md) / [private](private.md) / [protected](protected.md) / [scoped](scoped.md) / [Access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)
