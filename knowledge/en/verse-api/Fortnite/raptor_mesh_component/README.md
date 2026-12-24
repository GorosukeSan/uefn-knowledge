# raptor_mesh_component

> Summary: The mesh of a raptor made from `raptor_template`. The body and the eyes have separate materials.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
This shows that a raptor is angry by changing only its eyes.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }

SetEyes(Animal:entity, EyeMaterial:material):void =
    for (Mesh : Animal.FindDescendantComponents(raptor_mesh_component)):
        set Mesh.ML_JungleRaptor_Dinosaur_eye = EyeMaterial
```

The mesh is on a child `entity`, so look for it with `FindDescendantComponents`. [Spawning wildlife from Verse](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md) covers how to make one.

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
raptor_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var ML_JungleRaptor_Dinosaur<public>:material = external {}

    @editable
    var ML_JungleRaptor_Dinosaur_eye<public>:material = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ML_JungleRaptor_Dinosaur` | `material` | Material of the body |
| `ML_JungleRaptor_Dinosaur_eye` | `material` | Material of the eyes |

## Related
- [mesh_component](../../Verse/mesh_component/README.md)
- [boar_mesh_component](../boar_mesh_component/README.md)
- [chicken_mesh_component](../chicken_mesh_component/README.md)
- [wolf_mesh_component](../wolf_mesh_component/README.md)
