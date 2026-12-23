# Self

> Summary: `Self` refers to the instance inside a method. It starts with a capital (lowercase `self` is V3506). It cannot be used in module-level or extension functions.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Get():c = Self
Run():void = Register(Self)
```

## Rules
| Code | Result |
|---|---|
| `Self` in a class or interface method | Usable |
| `set Self.Value = ...` (var field) | Modifies it |
| `set Self = c{}` | V3509 |
| In a module-level function or an extension function `(X:int).F()` | V3548 |
| `option{Self}` as a field default | V3502 |
| `self` (lowercase) / `Self` as a definition name | V3506 / V3514 |

- A returned `Self` is the same instance; modifying it changes the original.
- Inside a method, fields and methods can be used without `Self.`.
- Use it to pass yourself to a registry, or to return yourself so calls can chain.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

registry := class:
    var Items:[]item = array{}

item := class:
    Value:int = 1

    # Passes this instance to another object
    AddTo(R:registry)<transacts>:void =
        set R.Items += array{Self}

    Itself()<transacts>:item =
        Self
```

## Common mistakes
- Using it in an extension function (refer to the parameter name instead).
- Using it in a field initial value. Initialize in `block:` or a method.

## Related
- [class](class.md) / [super](super.md) / [local](local.md)
