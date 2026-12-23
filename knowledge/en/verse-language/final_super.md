# final_super

> Summary: `<final_super>` fixes that a class is a direct child of its base and no class may later be inserted between them. It does not forbid further inheritance. Direct subclasses of `component` must have it (V3680).
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
health_component := class<final_super>(component):
```

## Where it can be used
| Place | Allowed |
|---|---|
| A class with a parent class, or implementing an interface | Yes |
| A class with neither | No (V3679) |
| struct | No (V3596) |

## Rules
- A class deriving directly from `component` requires `<final_super>`.
- Deriving further from it compiles; the child may carry the specifier again.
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
