# Self

> Summary: `Self` refers to the instance inside a method. It starts with a capital (lowercase `self` is V3506). It cannot be used in module-level or extension functions.
> Applies to: UEFN v44.10

## Syntax
```verse
Get():c = Self
Run():void = Register(Self)
```

## Rules
| Code | Result |
|---|---|
| `Self` in a class or interface method | Usable |
| `set Self.Value = ...` (var field) | Modifies it |
| `set Self = c{}` | V3509 |
| In the class's `block:` | Usable |
| In a module-level function or an extension function `(X:int).F()` | V3548 |
| In a `<constructor>` function | V3548 |
| `option{Self}` as a field default | V3502 |
| As a type, `X:Self` | V3547 |
| `Self = Other` in a class without `<unique>` | V3509 |
| `self` (lowercase) / `Self` as a definition name | V3506 / V3514 |

- A returned `Self` is the same instance; modifying it changes the original.
- Inside a method, fields and methods can be used without `Self.`.
- Use it to pass yourself to a registry, or to return yourself so calls can chain.
- The type of `Self` is the class where the method is written. With `Itself():item = Self` in the parent, a call on a subclass still returns `item` and does not fit the subclass type (V3509 in a variable, V3510 as a return value). Cast on the calling side, `sword[X.Itself()]`. `sword[Self]` also works inside the parent's methods.
- A parameter with the same name as a field is V3532. If you need the same name, qualify the parameter with `(local:)`:

```verse
counter := class:
    var Value:int = 0

    SetValue((local:)Value:int)<transacts>:void =
        set Self.Value = (local:)Value
```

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
