# final_super

> Summary: `<final_super>` fixes that a class is a direct child of its base and no class may later be inserted between them. It does not forbid further inheritance. Direct subclasses of `component` must have it (V3680).
> Applies to: UEFN v44.10

## Syntax
```verse
health_component := class<final_super>(component):
```

## Where it can be used
| Place | Allowed |
|---|---|
| A class with a parent class, or implementing an interface | Yes |
| A class with neither | No (V3679) |
| struct, interface | No (V3596) |
| On the name (`a<final_super> := class(component):`) | No (V3596). Write `class<final_super>` |

## Rules
- A class deriving directly from `component` requires `<final_super>`, including an `<abstract>` one. Classes deriving from `entity` or `tag` do not.
- Deriving further from it compiles; the child may omit the specifier or carry it again.
- It combines with `<abstract>` and `<final>`. For a component that must not be derived further, write `class<final_super><final>(component):`.
- A component that takes a type (`my_component(t:type) := class<final_super>(component):`) is V3678. The cause is `<castable>` on `component`, not `<final_super>`. See [castable](castable.md) for ways around it.
- It also works on your own base class or interface.
- It cannot be removed after publishing, and the parent cannot be changed.
- It underlies the Scene Graph rule that an entity holds one component per family ([inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

health_component := class<final_super>(component):
    Limit:int = 100

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("limit={Limit}")

# Further subclasses are allowed
armored_health_component := class(health_component):
    Armor:int = 10
```

## Common mistakes
- Forgetting it on a subclass of `component` (V3680).
- Adding it to a class without a parent (V3679).

## Related
[final](final.md) / [castable](castable.md) / [abstract](abstract.md) / [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
