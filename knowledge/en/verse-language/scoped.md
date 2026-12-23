# scoped

> Summary: `<scoped {Module, ...}>` exposes a definition only to the named modules. It passes the type check and a UEFN build.
> Applies to: UEFN v44.10

## Syntax
```verse
# fragment
X<scoped {b}>:int = 1
Y<scoped {b, c}>:int = 1
S<public> := scoped {b}
```

## Where it can be used
- Class members, class type names, module-level definitions.

## Rules
| Referencing from | Result |
|---|---|
| A named module (several allowed) | Passes |
| A child of a named module | Passes |
| The defining module | Passes |
| Any other module | V3593 |

- You can name it first, `S := scoped {b}`, then write `X<S>`.
- The v44.10 digest has no `<scoped` declarations.
- Use it to show internals only to particular modules (tests or another feature).

## Observed behaviour
- A declaration `G<scoped{M}>():int` passes a UEFN build (v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

vault := module:
    # Only the auditor module can see this value
    Secret<scoped {auditor}>:int = 42

auditor := module:
    Read<public>()<computes>:int =
        vault.Secret
```

## Related
- [public](public.md) / [internal](internal.md) / [private](private.md)
- [Access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)
