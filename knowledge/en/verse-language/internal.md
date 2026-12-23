# internal

> Summary: `<internal>` limits a definition to its module and child modules. It is the default when no access specifier is written.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
X<internal>:int = 1
token<public> := class<internal>:      # the type is visible but cannot be created outside
```

## Where it can be used
- Module-level definitions, class and interface members, `var` read/write access, `class<...>` (who may construct).

## Rules
| Item | Result |
|---|---|
| Another file of the same module | Usable |
| Child module | Can use the parent's internals |
| Another module, or a parent using a child's internals | V3593 |
| Creating a `class<internal>` from another module | V3593 |
| `var<internal> X<public>` | Readable outside, `set` is V3509 |
| A public function returning an internal type | V3593 |
| Type aliases | Only `<public>` or `<internal>` |

- A `<private>` field without default in a `class<internal>` is V3593.
- The error number for using it from another module may differ between versions (`Unverified`; [access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)).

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
- Making fields of a `class<internal>` `<private>`.

## Related
[public](public.md) / [private](private.md) / [protected](protected.md) / [scoped](scoped.md) / [AccessSpecifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)
