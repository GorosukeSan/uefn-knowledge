# interface

> Summary: An `interface` defines the methods and fields an implementer must provide. A class can implement any number; interfaces can inherit interfaces. Methods with bodies and fields with defaults are allowed.
> Applies to: UEFN v44.10

## Syntax
```verse
name := interface:
    field:type
    Method(args):return_type              # no body = must be implemented
    Method(args):return_type = body       # default implementation
c := class(name):
    field<override>:type = value
    Method<override>(args):return_type = body
```

## Rules
- An interface itself cannot be created (V3502).
- A class that leaves a bodiless method unimplemented is V3591; implementing without `<override>` is V3523.
- A class may implement several interfaces; an interface may inherit with `interface(a, b)`. A class cannot be its parent (V3599). Listing one twice is V3592.
- Fields with defaults are readable without the implementer writing anything.
- A field without a default is either overridden with a value or given at creation, as in `door{Width := 3}`. Otherwise it is V3600. Writing the same field without `<override>` is V3532.
- An override may narrow the field type to a subclass (`X:animal` to `X<override>:cat`). The type of a `var` field cannot be narrowed (V3602).
- An implementation may have fewer effects but not more. `F()<suspends>:int` can be implemented without `<suspends>`; the reverse reports V3523, V3532 and V3591 together.
- Inheriting the same interface indirectly twice compiles (`class(i, j)` where `j` inherits `i`, or a parent class that already implements `i`).
- An interface cannot `<override>` a member of its parent interface (V3523). To change a default implementation, override it in an `<abstract>` class in between.
- Methods called from a default body dispatch to the implementer's override.
- When two interfaces have a member of the same name, implement them separately with qualifiers such as `(iface_a:)Run<override>` ([inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)).
- Inside an override, the qualifier `(i:)F()` does not call the parent implementation (warning V2003); use `(super:)`.

## Specifiers
| Code | Result |
|---|---|
| `interface<castable>`, `interface<unique>`, `interface<computes>` | Compiles |
| `interface<abstract>`, `<final>`, `<concrete>`, `<final_super>` | V3596 |
| `<final>` on a member (`F<final>():int = 1`) | Compiles. Overriding it is V3568 |

`<castable>` and `<unique>` are inherited by the implementing class. Implementing an interface that has no effect specifier with `class<computes>` is V3512; make the interface `interface<computes>` too.

## Parametric interfaces
`i(t:type) := interface:` is allowed. One class cannot implement it separately for two types, as in `class(i(int), i(string))`.

```verse
# NG: V3532
i(t:type) := interface:
    Get():t

c := class(i(int), i(string)):
    Get<override>():int = 1
    Get<override>():string = "a"
```

Writing only the `Get` of `i(int)`, which is listed first, compiles, but passing `c` as `i(int)` or `i(string)` is then V3509. Writing only the `Get` of `i(string)` is still V3532. Write one class per type and hold both in fields.

| Code | Result |
|---|---|
| A `var` field such as `var Value:t` | V3502. Use a method such as `Get():t` |
| `<castable>` | V3678 ([castable](castable.md)) |
| Casting with `i(int)[X]` | V3502 |

## Members with the same name
| Code | Result |
|---|---|
| `Run<override>` without the interface name | V3609 |
| Calling `X.Run()` from outside | V3518. Write `X.(iface_a:)Run()` |
| Reading a field `X.Power` from outside | V3588. Write `X.(iface_a:)Power` |
| The parent class has a method of that name and the interface's is not implemented | V3591 |

In the last row, the parent class's `Run` does not count as the interface's `Run`. Connect them with `(iface_a:)Run<override>():int = (parent:)Run()`. Fields of the same name are separate values for each interface; changing one leaves the other as it was.

## Observed behaviour
- v44.10: default implementations, overrides and default fields work through the interface type.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

describable := interface:
    Name():string

    # Default implementation built on the abstract method
    Caption():string =
        "[{Name()}]"

door := class(describable):
    Name<override>():string =
        "door"

interface_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Item:describable = door{}
        Print(Item.Caption())
```

## Common mistakes
- Implementing without `<override>`.
- Trying to create an interface directly.

## Related
[class](class.md) / [super](super.md) / [override](override.md) / [subtype](subtype.md) / [comparable](comparable.md)
