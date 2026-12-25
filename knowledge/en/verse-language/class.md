# class

> Summary: A `class` is a reference type with fields and methods. Create it with `c{X := 1}`; assignment shares the same instance. It has at most one parent class and any number of interfaces.
> Applies to: UEFN v44.10

## Syntax
```verse
name := class:                  # no parent
name := class(parent, iface):
    field:type = default
    var mutable:type = default
    Method(args):return_type = body
```

## Rules
- Classes are defined at module level only (V3502 inside a function or another class). A parametric class is `name(t:type) := class:`.
- One parent class only (V3589 for two). Listing the same interface twice is V3592.
- A field without a default must be given at creation (V3600). A field without `var` cannot be changed (V3509).
- Reference semantics: after `B := A`, changing a `var` through `B` is visible through `A`.
- By default it cannot be compared with `=` or used as a map key (V3509). [unique](unique.md) adds identity comparison.
- A field may be an option of its own type (not possible in a struct).
- Methods called from parent code dispatch to the actual type's override.
- Field defaults cannot call functions (V3582). Use `block:` or a [constructor](constructor.md) function for computed values.
- The class's `block:` runs after the values given in `c{X := 1}` are set, so it can read them.
- According to the official documentation, the order in which the parent's and child's `block:` run is reversed between runtimes. Do not depend on it.
- Defining a method with the same name and parameters as one in the parent or an interface without `<override>` is V3523. With different parameter types it is a separate overload and compiles. Redefining a field is V3532.
- A field without a default that is less accessible than the class is V3593, because code that can create the class could not supply its value. This covers `<private>` and `<protected>` fields, and also a plain `X:int` inside `c<public> := class:`.

For data you want copied as a whole, use [struct](struct.md).

## Parametric classes
```verse
box(t:type) := class:
    Value:t

table(k:subtype(comparable), v:type) := class:
    var Items:[k]v = map{}

MakeBox():box(int) =
    box(int){Value := 1}
```

Fix the type when you use it, as in `box(int)`. A type used as a map key needs `k:subtype(comparable)`; with `k:type`, `[k]v` is V3509.

| Code | Result |
|---|---|
| Creating `box{}` without a type / a parameter `X:box` | V3605 / V3547 |
| `box(t:type) := class(t):` (inheriting the type received) | V3590 |
| Holding itself with the same type, `Next:?box(t)` | Compiles |
| Holding itself with another type, `Next:?box(?t)` | V3509 |
| `<abstract>`, `<final>`, `<unique>`, `<concrete>` | Compiles |
| `<castable>`, or inheriting `component` and the like | V3678 ([castable](castable.md)) |
| `<persistable>` | V3502 |

When `cat` is a subclass of `animal`, how the class uses `t` decides whether `box(cat)` can be passed as `box(animal)`.

| How `t` is used in the class | What can be passed |
|---|---|
| Read only, as in `Value:t` | `box(cat)` as `box(animal)` |
| Only received as a parameter, as in `Put(X:t):void` | The reverse: `box(animal)` as `box(cat)` |
| `var Value:t`, or both received and returned | Neither (V3509, or V3510 for a return value) |

A class with a field such as `var Value:t` cannot be received by a `where t:type` function (V3552). See [where](where.md) for ways around it.

## Inherited specifiers and combinations
Specifiers are written side by side, as in `class<abstract><castable>`, in any order.

| Specifier | Inherited by subclasses | Cannot be combined with |
|---|---|---|
| [abstract](abstract.md) | No | `<concrete>` (V3632) |
| [final](final.md) | No subclasses allowed (V3569) | - |
| [concrete](concrete.md) | Yes. Fields added by a subclass need defaults too (V3519) | `<abstract>` (V3632) |
| [unique](unique.md) | Yes | `<persistable>` (V3664) |
| [castable](castable.md) | Yes | A parametric class (V3678) |
| [final_super](final_super.md) | No | A class with no parent and no interface (V3679) |
| [persistable](persistable.md) | No subclasses, since `<final>` is required | `<unique>` (V3664), a missing `<final>` (V3663), a parent or an interface (V3665) |

An effect such as `class<computes>` cannot be narrower than the parent's. `class<computes>` that inherits a class or interface with no effect specifier is V3512.

## Observed behaviour
- v44.10: override, `super`, `Self`, field override and calls through a base-typed variable.
- v44.10: casting to the actual child type succeeds and to a sibling type fails.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

counter := class:
    var Total:int = 0

    # Adds Value and returns the new total
    Add(Value:int)<transacts>:int =
        set Total += Value
        Total

named_counter := class(counter):
    Name:string = "score"

class_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Coins := named_counter{Name := "coins"}
        Shared := Coins
        # Same instance, so Coins sees the change
        Shared.Add(3)
        Print("{Coins.Name}={Coins.Total}")
```

## Common mistakes
- Every `c{}` creates a new instance; pass the same value to share it.
- Defining a class inside a function (V3502).

## Related
[struct](struct.md) / [interface](interface.md) / [archetype](archetype.md) / [super](super.md) / [self](self.md) / [subtype](subtype.md) / [Inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
