# public

> Summary: `<public>` makes something usable from anywhere. Without a specifier it is internal. Making a class public does not make its members public.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
X<public>:int = 1
c<public> := class<public>:
var<private> Balance<public>:int = 0
```

## Where it can be used
- Module-level definitions (constants, functions, types, modules), members of classes, interfaces and structs, and `var` read and write.
- `class<public>` sets the access of the constructor.

## Rules
| Item | Detail |
|---|---|
| No specifier | internal; use from another module is V3593 |
| Class members | internal unless specified, even if the class is public |
| Nested modules and subfolders | Every module on the path needs `<public>` (V3593) |
| On a definition inside a function | V3661 |
| Duplicate specifier / two different ones | V3642 / V3543 |
| Returning an internal type from a public function | V3593 |
| On an overriding member | Not allowed (V3650) |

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
- Forgetting an intermediate module.

## Related
- [internal](internal.md) / [private](private.md) / [protected](protected.md) / [scoped](scoped.md) / [epic_internal](epic_internal.md)
- [Access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md) / [Compatibility after publishing](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
