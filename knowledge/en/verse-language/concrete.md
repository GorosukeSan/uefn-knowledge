# concrete

> Summary: `<concrete>` requires every field to have a default. Its type can be held as a value (`concrete_subtype`) and instantiated with `T{}`.
> Applies to: UEFN v44.10

## Syntax
```verse
enemy := class<concrete>:
settings := struct<concrete>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| class, struct | Yes |
| interface | No (V3596) |

## Rules
- A field without a default is V3519, including fields inherited from the parent or interfaces. Give an inherited field a value with `X<override>:int = 0`.
- Passing values at creation, as in `enemy{Health := 50}`, still works.
- `<concrete>` is inherited. Fields added by a subclass need defaults even if the subclass is not marked (see below).
- `T{}` cannot pass field values (`T{Health := 50}` is V3552). Change `var` fields after creating it.
- To create from a `concrete_subtype(c)` value, hold `T` in a class field and write `T{}`. Written directly on a `T` received as a function parameter, it is V3545 in the UEFN build.
- A class where neither it nor a parent is `<concrete>` does not fit `concrete_subtype(c)` even if all fields have defaults (V3509 in the UEFN build). The UE6 development compiler accepts both this and `T{}` on a function parameter.
- `creative_device` is `<concrete>`, so every field of your device needs a default, including `@editable` ones (V3519). `component` is not `<concrete>`, so a class deriving from `component` can omit them.
- Make a struct `<concrete>` to edit it with `@editable`.

## Subclasses inherit it
```verse
# NG: V3519
enemy := class<concrete>:
    Health:int = 100

boss := class(enemy):
    Phase:int
```

| Code | Result |
|---|---|
| Adding a field without a default to a subclass of a `<concrete>` class | V3519 |
| Making a subclass of a `<concrete>` class `<abstract>` | V3632 |
| Passing an unmarked subclass as `concrete_subtype(enemy)` | Compiles |
| A `<concrete>` subclass of an `<abstract>` parent | Compiles |
| Both `<abstract>` and `<concrete>` on one class | V3632 |
| `Value:t` in `box(t:type) := class<concrete>:` | V3519. `Value:?t = false` compiles |

For a base class whose subclasses are swapped, make the base `<abstract>` and put `<concrete>` only on the subclasses you create. In the UE6 development compiler `<concrete>` is no longer inherited, and the first two rows compile.

## Observed behaviour
- v44.10: `T{}` creates an instance from a type held in a field.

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
