# public

> Summary: `<public>` makes something usable from anywhere. Without a specifier a definition is internal, except struct fields and enum values. Making a class public does not make its members public.
> Applies to: UEFN v44.10

## Syntax
```verse
X<public>:int = 1
c<public> := class<public>:
var<private> Balance<public>:int = 0
```

## Where it can be used
| Place | Allowed specifiers | When omitted |
|---|---|---|
| Module-level definitions (constants, functions, types, modules) | `<public>` `<internal>` `<scoped {...}>` | internal |
| Class and interface members | Those three, `<protected>`, `<private>` | internal |
| Struct fields | `<public>` only (others are V3594) | public |
| Enum values | None (V3596) | Same as the enum |
| `var<...> X` (write access) | Same as members | Same as the read access of X |
| `class<...>` (constructing and deriving) | `<public>` `<internal>` `<scoped {...}>` `<protected>` | public |
| `struct<...>`, `interface<...>` | `<public>` `<internal>` `<scoped {...}>` | public |
| Definitions inside a function | None (V3661; `var<...>` is V3641) | - |

`c<public> := class:` exposes both the type and its construction. To expose only the type, write `c<public> := class<internal>:` ([internal](internal.md)).

## Rules
| Item | Detail |
|---|---|
| No specifier on a member or module-level definition | internal; use from another module is V3593 |
| Class members | internal unless specified, even if the class is public |
| Nested modules and subfolders | A module next to the calling code (`shop` in the sample) works without a specifier. Every module nested inside it on the path needs `<public>` (V3593) |
| On a definition inside a function | V3661 |
| Duplicate specifier / two different ones | V3642 / V3543 |
| Internal type in a public function's parameters or return type, a public field, or a public alias `a<public> := c` | V3593 |
| `d<public> := class(c)` deriving from an internal class | Passes |
| Public class with an internal field that has no default, `X:int` | V3593 |
| On an overriding member | Not allowed (V3650) |

- The field without a default is rejected because outsiders could construct the class but not supply the field. Give it a default, make it `<public>`, or make the class `class<internal>`.
- After publishing, access can be widened but not narrowed. Start internal and make it public once the API settles.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

shop := module:
    wallet<public> := class<public>:
        var<private> Balance<public>:int = 0

        Deposit<public>(Amount:int)<transacts>:void =
            set Balance += Amount

Use()<transacts>:int =
    Wallet := shop.wallet{}
    Wallet.Deposit(5)
    Wallet.Balance
```

## Common mistakes
- Making the class `<public>` but not its members.
- Forgetting `<public>` on a module nested along the path.

## Related
- [internal](internal.md) / [private](private.md) / [protected](protected.md) / [scoped](scoped.md) / [epic_internal](epic_internal.md)
- [Access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md) / [Compatibility after publishing](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
