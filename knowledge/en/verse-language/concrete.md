# concrete

> Summary: `<concrete>` requires every field to have a default. Its type can be held as a value (`concrete_subtype`) and instantiated with `T{}`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
enemy := class<concrete>:
settings := struct<concrete>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| class, struct | Yes |
| interface | No (V3596) |

## Rules
- A field without a default is V3519, including fields inherited from interfaces.
- Subclasses need not be concrete.
- Combining with `<abstract>` is V3632.
- `T{}` from a `concrete_subtype(c)` value works when `T` is a class field. A `T` received as a function parameter is V3545 in the UEFN build.
- A class without `<concrete>` does not fit `concrete_subtype(c)` even if all fields have defaults (V3509 in the UEFN build). A type checker tool may let both cases through.
- `creative_device` is `<concrete>`, so fields of derived classes also need defaults.
- Make a struct `<concrete>` to edit it with `@editable`.

## Observed behaviour
- `Verified` (v44.10): `T{}` creates an instance from a type held in a field.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

enemy := class<concrete>:
    Health:int = 100

strong_enemy := class<concrete>(enemy):
    Health<override>:int = 300

spawn_table := class:
    Kind:concrete_subtype(enemy) = enemy

    # Instantiates the type held in the field
    Make()<transacts>:enemy =
        Kind{}

concrete_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Table := spawn_table{Kind := strong_enemy}
        Spawned := Table.Make()
        Print("health={Spawned.Health}")
```

## Common mistakes
- Leaving a field without a default (V3519).
- Adding it to a class that should force callers to supply values.

## Related
[abstract](abstract.md) / [castable](castable.md) / [editable](editable.md) / [subtype](subtype.md) / [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
