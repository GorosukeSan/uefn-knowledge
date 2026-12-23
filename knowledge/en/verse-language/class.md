# class

> Summary: A `class` is a reference type with fields and methods. Create it with `c{X := 1}`; assignment shares the same instance. It has at most one parent class and any number of interfaces.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
name := class:                  # no parent
name := class(parent, iface):
    field:type = default
    var mutable:type = default
    Method(args):return_type = body
```

## Rules
- Classes are defined at module level only (V3502 inside a function). A parametric class is `name(t:type) := class:`.
- One parent class only (V3589 for two). Listing the same interface twice is V3592.
- A field without a default must be given at creation (V3600). A field without `var` cannot be changed (V3509).
- Reference semantics: after `B := A`, changing a `var` through `B` is visible through `A`.
- By default it cannot be compared with `=` or used as a map key (V3509). [unique](unique.md) adds identity comparison.
- A field may be an option of its own type (not possible in a struct).
- Methods called from parent code dispatch to the actual type's override.
- Field defaults cannot call functions (V3582). Use `block:` or a [constructor](constructor.md) function for computed values.
- With inheritance, the order in which the parent's and child's `block:` run is reversed between runtimes (`Official docs`). Do not depend on it.
- Redefining an interface method without `<override>` is V3523.

For data you want copied as a whole, use [struct](struct.md).

## Observed behaviour
- `Verified` (v44.10): override, `super`, `Self`, field override and calls through a base-typed variable.
- `Verified` (v44.10): casting to the actual child type succeeds and to a sibling type fails.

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
