# private

> Summary: `<private>` is usable only inside the class or interface that defines it, not even from subclasses. `var<private> X<public>` can be read but not written from outside.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
X<private>:int = 1
var<private> Y:int = 1
```

## Where it can be used
| Place | Allowed |
|---|---|
| Class and interface members, var read and write | Yes |
| Module-level definitions and modules | No (V3594) |
| Struct members | No (V3594) |

## Rules
| Code | Result |
|---|---|
| Reading `private` of another instance of the same class | Passes |
| `O.X` from a function outside the class | V3593 |
| Use from a subclass | V3593 |
| `c{X := 2}` at construction | V3593 |
| Subclass declaring a field named like the parent's private one | Passes |
| `set` of `var<private> X<public>` from outside | V3509 |
| Reading `var<private> X:int` (no read specifier) from the same module | Passes (read is internal) |
| Overriding an interface's `<private>` method in the implementer | V3593 |

Use `<protected>` to share with subclasses, and no specifier to share within the module.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

bank_account := class:
    var<private> Balance<public>:int = 0

    Deposit<public>(Amount:int)<transacts>:void =
        set Balance += Amount

    # Another instance of the same class may be read
    Richer<public>(Other:bank_account)<reads><decides>:void =
        Balance > Other.Balance

Read(Account:bank_account)<reads>:int =
    Account.Balance
```

## Common mistakes
- Using `<private>` for something a subclass should use.
- Making writes wider than reads, as in `var<public> X<private>`.

## Related
- [protected](protected.md) / [public](public.md) / [internal](internal.md) / [var](var.md)
- [Access specifiers](../uefn/01_VerseLanguage/AccessSpecifiers.md)
