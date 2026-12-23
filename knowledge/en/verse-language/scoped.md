# scoped

> Summary: `<scoped {Module, ...}>` exposes a definition only to the named modules. The type check and a UEFN build pass; whether it can be used in publishing is unverified.
> Applies to: UEFN v44.10 | Confidence: Partially verified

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
- Use it to show internals only to particular modules (tests or another feature). Check in your own environment before using it in code you publish.

## Observed behaviour
- A declaration `G<scoped{M}>():int` passes a UEFN build (Build-verified, v44.10). Publishing is Unverified.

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
