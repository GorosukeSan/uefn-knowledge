# interface

> Summary: An `interface` defines the methods and fields an implementer must provide. A class can implement any number; interfaces can inherit interfaces. Methods with bodies and fields with defaults are allowed.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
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
- Fields with defaults and `var` fields are readable without the implementer writing anything.
- Methods called from a default body dispatch to the implementer's override.
- Parametric interfaces are allowed, and `<castable>` or `<unique>` may be applied.
- When two interfaces have a member of the same name, implement them separately with qualifiers such as `(iface_a:)Run<override>` ([inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)).
- The qualifier `(i:)F()` does not call the parent implementation (warning V2003); use `(super:)`.

## Observed behaviour
- `Verified` (v44.10): default implementations, overrides and default fields work through the interface type.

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
