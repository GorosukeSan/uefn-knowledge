# mesh_part_handle

> Summary: The reference in a hit result that says which mesh was hit. `GetEntity[]` gives the `entity`, `GetComponent[]` gives the mesh.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It arrives as `SourceMeshHandle` (your side) and `TargetMeshHandle` (the other side) of an [overlap_hit](../overlap_hit/README.md), [sweep_hit](../sweep_hit/README.md) or [collision_hit](../collision_hit/README.md). Use `GetEntity[]` for who was hit and `GetComponent[]` for which mesh. Despite the name, there is no usable function yet that returns the part.

## How to use it
This checks what an entity would hit first if it moved forward.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Attach to an entity that has a mesh
bumper_component<public> := class<final_super>(component):
    @editable
    ReachCentimeters:float = 300.0

    CheckAhead<public>():void =
        Ahead := Entity.GetGlobalTransform().Rotation.GetForwardAxis() * ReachCentimeters
        # Hits come nearest first, so the first one that is not this entity is what it hits first
        Targets := for:
            Hit : Entity.FindSweepHits(Ahead)
            Other := Hit.TargetMeshHandle.GetEntity[]
            Other <> Entity
        do:
            Hit.TargetMeshHandle
        if (First := Targets[0]):
            if (First.GetComponent[]):
                Print("a mesh such as a box or a floor is in the way")
            else:
                Print("a person is in the way")
```

The failure of `GetComponent[]` is used as an answer here, "not a mesh", rather than an error. When a person is hit, only `GetEntity[]` succeeds and gives the character's `entity`.

## Behavior and notes
- A person gives one reference per query. It is not split into head, body and so on (v44.00).
- An item in someone's hand is a separate reference. `GetComponent[]` succeeds on it and gives the item's mesh (v44.00).
- When you pass a shape such as `collision_sphere` to the query, `GetComponent[]` fails on your side and `GetEntity[]` returns the simulation entity, not the one you called it on (v43.12). Call the query without a shape if you need your side.
- You can still read a reference after its target left the scene (v43.12). If you keep one for later, check `IsInScene[]` first.
- You cannot construct one (error V3593), compare two with `=`, or use one as a map key (error V3509). To remember a target, use the `entity` you took out as the key.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
```

## Functions
| Function | Description |
| --- | --- |
| [GetEntity](../entity_handle/GetEntity.md) | Returns the `entity` on that side |
| [GetComponent](../component_handle/GetComponent.md) | Returns the `mesh_component` on that side, or fails if it is not a mesh |

## Related
- [Finding out who was hit through a handle](../../../uefn/02_SceneGraphDesign/MeshPartHandle.md)
