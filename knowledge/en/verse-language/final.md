# final

> Summary: `<final>` forbids inheritance, override or reassignment. It applies to classes, methods and fields.
> Applies to: UEFN v44.10

## Syntax
```verse
limits := class<final>:       # cannot be derived
    F<final>():int = 1        # cannot be overridden
    X<final>:int = 1          # cannot be overwritten
```

## Where it can be used
| Place | Allowed |
|---|---|
| `class<final>` | Yes |
| Class and interface methods | Yes (a body is required) |
| Class, interface and struct fields, `var` | Yes (a default is required) |
| The struct or interface type itself, `a<final> := class:` | No (V3596) |
| Module-level definitions and functions | No (V3674) |

## Rules
- Deriving from a `class<final>` is V3569.
- Overriding a `<final>` method is V3568 (interface methods too).
- Overwriting a `<final>` field in an archetype or subclass is V3568.
- A `<final>` field without a default, or a `<final>` function without a body, is V3673.
- A field initializer may refer to a previously declared `<final>` field (V3502 if it is not final, is declared later, belongs to the parent or is `@editable`).
- A `<persistable>` class must be `<final>` (V3663). The UE6 development compiler accepts it without `<final>`.
- After publishing, `<final>` can be removed but not added.

| Code | Result |
|---|---|
| Changing `var X<final>:int = 1` with `set X = 2` | Compiles. Only overwriting at creation or in a subclass is forbidden |
| `F<override><final>():int = 2` (override here, forbid it further down) | Compiles. Overriding it in a grandchild is V3568 |
| `X<override><final>:int = 2` | Compiles. `b{X := 3}` is V3568 |
| Overriding a parent method in `class<final>(parent):` | Compiles. Only deriving from this class is forbidden |
| A method without a body in a `class<final>` | V3591 |
| Deriving `class(box(int))` from `box(t:type) := class<final>:` | V3569 |

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

limits := class<final>:
    # A final field needs a default and cannot be overwritten
    Width<final>:int = 8
    Height<final>:int = 4
    Cells:int = Width * Height

    Name<final>()<computes>:string =
        "limits"

final_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Board := limits{}
        Print("{Board.Name()}={Board.Cells}")
```

## Common mistakes
- Writing `a<final> := class:` on the name.
- Trying to change a final field in an archetype.

## Related
[abstract](abstract.md) / [final_super](final_super.md) / [override](override.md) / [persistable](persistable.md) / [Inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
