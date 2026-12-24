# wolf_mesh_component

> Summary: The mesh of a wolf made from `wolf_template`. Replace `Wolf` to change its material.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
This changes the material while the wolf is weakened and puts it back afterwards.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Takes the normal material too, so overlapping calls still restore it
ShowWeakened(Animal:entity, NormalMaterial:material, WeakMaterial:material, Seconds:float)<suspends>:void =
    for (Mesh : Animal.FindDescendantComponents(wolf_mesh_component)):
        set Mesh.Wolf = WeakMaterial
        defer:
            set Mesh.Wolf = NormalMaterial
        Sleep(Seconds)
```

Restoring it in `defer` means the old material comes back even if the function is cancelled halfway. The mesh is on a child `entity`, so look for it with `FindDescendantComponents`. [Spawning wildlife from Verse](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md) covers how to make one.

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
wolf_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Wolf<public>:material = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Wolf` | `material` | Material of the body |

## Related
- [mesh_component](../../Verse/mesh_component/README.md)
- [boar_mesh_component](../boar_mesh_component/README.md)
- [chicken_mesh_component](../chicken_mesh_component/README.md)
- [raptor_mesh_component](../raptor_mesh_component/README.md)
