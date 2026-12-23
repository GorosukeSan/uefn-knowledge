# castable

> Summary: `<castable>` lets the type of a class or interface be held as a value (`castable_subtype(t)`) and used for runtime type checks `T[X]`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
key := class<abstract><castable>:
F(Kind:castable_subtype(key), Value:key)<computes><decides>:key =
    Kind[Value]
```

## Where it can be used
| Place | Allowed |
|---|---|
| class, interface | Yes |
| struct | No (V3596) |
| parametric class | No (V3678) |

## Rules
- An ordinary downcast `derived[X]` does not need `<castable>`.
- A class used in `castable_subtype(c)` must be `<castable>`; otherwise the UEFN build reports V3509 (a type checker tool may let it through).
- Subclasses inherit castability, so a child type can be passed as `castable_subtype(base)`.
- Component searches such as `FindDescendantComponents` take `castable_subtype(component)`.
- `castable_concrete_subtype(c)` is both castable and concrete.
- It cannot be added or removed after publishing.
- An `@editable` field of type `castable_subtype` is not allowed (V3604 in the UEFN build).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

message_key := class<abstract><castable>:

damage_key := class<concrete>(message_key):

heal_key := class<concrete>(message_key):

castable_demo_device := class(creative_device):
    # Uses the type itself as a filter
    Count(Kind:castable_subtype(message_key), Messages:[]message_key):int =
        Found := for (Item : Messages, Match := Kind[Item]):
            Match
        Found.Length

    OnBegin<override>()<suspends>:void =
        Messages:[]message_key = array{damage_key{}, heal_key{}, damage_key{}}
        Print("damage={Count(damage_key, Messages)}")
```

## Common mistakes
- Keeping string IDs; with types as keys a typo becomes a compile error.
- Adding it to a class you never treat as a type value (it cannot be removed later).

## Related
[concrete](concrete.md) / [abstract](abstract.md) / [final_super](final_super.md) / [subtype](subtype.md) / [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
