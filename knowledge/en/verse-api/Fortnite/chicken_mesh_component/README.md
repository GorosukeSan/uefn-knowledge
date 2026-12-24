# chicken_mesh_component

> Summary: The mesh of a chicken made from `chicken_template`. Replace `Chicken` to change its material.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
This changes the look of a single chicken, such as a golden one worth extra points.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }

MakeGolden(Animal:entity, GoldMaterial:material):void =
    for (Mesh : Animal.FindDescendantComponents(chicken_mesh_component)):
        set Mesh.Chicken = GoldMaterial
```

The mesh is on a child `entity`, so look for it with `FindDescendantComponents`. [Spawning wildlife from Verse](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md) covers how to make one.

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
chicken_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Chicken<public>:material = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Chicken` | `material` | Material of the body |

## Related
- [mesh_component](../../Verse/mesh_component/README.md)
- [boar_mesh_component](../boar_mesh_component/README.md)
- [wolf_mesh_component](../wolf_mesh_component/README.md)
- [raptor_mesh_component](../raptor_mesh_component/README.md)
