# final

> Summary: `<final>` forbids inheritance, override or reassignment. It applies to classes, methods and fields.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
limits := class<final>:       # cannot be derived
    F<final>():int = 1        # cannot be overridden
    X<final>:int = 1          # cannot be overwritten
```

## Where it can be used
| Place | Allowed |
|---|---|
| `class<final>` | Yes |
| Class and interface methods | Yes (a body is required) |
| Class fields, `var` | Yes (a default is required) |
| The struct or interface type itself, `a<final> := class:` | No (V3596) |
| Module-level definitions and functions | No (V3674) |

## Rules
- Deriving from a `class<final>` is V3569.
- Overriding a `<final>` method is V3568 (interface methods too).
- Overwriting a `<final>` field in an archetype or subclass is V3568.
- A `<final>` field without a default, or a `<final>` function without a body, is V3673.
- A field initializer may refer to a previously declared `<final>` field (V3502 if it is not final).
- A `<persistable>` class must be `<final>` (V3663 in the UEFN build; a type checker tool may let it through).
- Non-final can become final after publishing, but not the reverse.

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
