# boar_mesh_component

> Summary: The mesh of a boar made from `boar_template`. Replace `Boar` to change its material.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
This swaps the material of a boar you spawned, for example to tell a boss from the ordinary ones by color.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }

PaintBoar(Animal:entity, NewMaterial:material):void =
    for (Mesh : Animal.FindDescendantComponents(boar_mesh_component)):
        set Mesh.Boar = NewMaterial
```

The mesh is on a child `entity`, so look for it with `FindDescendantComponents`. [Spawning wildlife from Verse](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md) covers how to make one.

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
boar_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Boar<public>:material = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Boar` | `material` | Material of the body |

## Related
- [mesh_component](../../Verse/mesh_component/README.md)
- [chicken_mesh_component](../chicken_mesh_component/README.md)
- [wolf_mesh_component](../wolf_mesh_component/README.md)
- [raptor_mesh_component](../raptor_mesh_component/README.md)
