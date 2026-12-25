# castable

> Summary: `<castable>` lets the type of a class or interface be held as a value (`castable_subtype(t)`) and used for runtime type checks `T[X]`. A `<castable>` class can no longer be parametric (`class_name(t:type)`).
> Applies to: UEFN v44.10

## Syntax
```verse
key := class<abstract><castable>:
F(Kind:castable_subtype(key), Value:key)<computes><decides>:key =
    Kind[Value]
```

## Where it can be used
| Place | Allowed |
|---|---|
| `key := class<castable>:` | Yes |
| `key := interface<castable>:` | Yes |
| `box(t:type) := class<castable>:` | No (V3678). The same goes for interfaces |
| struct, enum | No (V3596) |
| variable, function, module | No (V3596; `module<castable>` is V3604) |

## Not allowed on parametric classes
A `<castable>` class cannot take a type, as in `class_name(t:type)`.

```verse
# NG: V3678
box(t:type) := class<castable>:
    Value:t
```

`box(int)` and `box(string)` are different types in code, but a value at runtime does not carry what `t` was. A type check could not tell them apart, so the two cannot be combined. Casting straight to a parametric type, `box(int)[X]`, fails for the same reason (V3502).

**Subclasses are restricted too.** `component`, `entity` and `tag` are already `<castable>`, so this is also V3678:

```verse
# NG: V3678. It inherits <castable> from component
store_component(t:type) := class<final_super>(component):
    var Items:[]t = array{}
```

| Code | Result |
|---|---|
| `<castable>` on a parametric class | V3678 |
| A parametric class that inherits a `<castable>` class or interface | V3678 |
| `<castable>` on a subclass of a parametric class with the type fixed | Compiles |
| A field of a parametric class inside a `<castable>` class | Compiles |

`creative_device` is not `<castable>`, so `my_device(t:type) := class(creative_device):` does not hit this error.

In the UE6 development compiler, only the inheritance in the second row is allowed. The first row is still V3678.

### When you need a type parameter
There are two ways around it. Both keep the part that takes a type apart from the `<castable>` part.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# The part that takes a type. No <castable> here
store(t:type) := class:
    var Items:[]t = array{}

    Add(Item:t):void =
        set Items += array{Item}

# Option 1: fix the type by inheriting, and mark that class <castable>
score_store := class<castable>(store(int)){}

# Option 2: hold it in a field of the component
score_component := class<final_super>(component):
    Scores:store(int) = store(int){}

    OnSimulate<override>()<suspends>:void =
        Scores.Add(10)
```

In option 1, `score_store` no longer takes `t`, so it can be passed as `castable_subtype(store(int))`. In option 2, the logic lives in the parametric class and the component only holds it. You write one component per type, but the logic stays in one place.

## Rules
- An ordinary downcast `derived[X]` does not need `<castable>`.
- A class passed as `castable_subtype(c)` must be `<castable>`; otherwise the UEFN build reports V3509. `c` must be a class or an interface: `castable_subtype(int)` is V3509.
- `T[X]` also works on a type received as `subtype(c)`, which accepts any subclass of `c`.
- The UE6 development compiler treats this differently: any non-parametric class can be passed as `castable_subtype(c)`, marked or not, while `T[X]` on a `subtype(c)` is V3678. Prefer `castable_subtype` for parameters used in type checks.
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
- Adding it to a class you never treat as a type value (it cannot be removed later, and neither the class nor its subclasses can be parametric).

## Related
[concrete](concrete.md) / [abstract](abstract.md) / [final_super](final_super.md) / [subtype](subtype.md) / [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
