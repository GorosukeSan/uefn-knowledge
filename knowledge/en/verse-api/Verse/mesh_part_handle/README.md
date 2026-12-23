# mesh_part_handle

> Summary: Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Declaration
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
# Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
```
```verse
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
    @experimental
    GetMeshPart<epic_internal>()<reads><decides>:mesh_part = GetMeshPart_Internal[MeshPart?]
    @experimental
    MeshPart<epic_internal>:?mesh_part = false
```

## Functions
| Function | Available (v43.10) | Details |
|---|---|---|
| [GetEntity](../entity_handle/GetEntity.md) | Yes | The entity at the end |
| [GetComponent](../component_handle/GetComponent.md) | ○ | The end `mesh_component`. Fails for ends that are not meshes and for the Source side of volume queries |
| GetMeshPart | × (`<epic_internal>`) | The end mesh_part. Calling it gives error 3593 "illegal access to epic_internal function" (verified (v43.12, in the editor). It does exist) |

## Compile-time constraints (Verified (v43.12, in the editor))
| ID | Code | Result |
|---|---|---|
| — | `mesh_part_handle{}` | Error 3593 (cannot be constructed) |
| - | Inherit with `class(entity_handle)` | Error 3593 |
| — | `H1 = H2` | Error 3509 (not comparable) |
| — | `[mesh_part_handle]int` | Error 3509 (cannot be used as a map key) |
| — | `H.Component` | Error 3593 (epic_internal data) |
| - | `mesh_part_handle[EntityHandle]` / `mesh_part_handle[ComponentHandle]` | Passes (can be downcast) |
| Holding | `var Kept:?mesh_part_handle = false` / `set Kept = option{Hit.TargetMeshHandle}` | Passes (can be held) |

## Behavior in the editor (v43.12)
- Entity to entity: Source = the calling entity and its mesh, Target = the other entity and its mesh.
- Source of volume queries: no component; the entity is the simulation entity.
- The handle of a removed object can still be read.
- Partially verified (v44.00, in the editor): for Overlap / Sweep hitting a player (fort_character), there is only one player handle per query. `GetEntity[]` = the character entity, `GetComponent[]` fails, and TargetComponent is the transform_component of the character entity. The same at any body height and in the air; it is not split by body part.
- Partially verified (v44.00, in the editor): a held item in hand is a separate handle (the item's entity; `GetComponent[]` succeeds = the item's mesh_component). The same contents whether equipped or placed on the ground.

## Related
- [entity_handle](../entity_handle/README.md) / [component_handle](../component_handle/README.md)
- [overlap_hit](../overlap_hit/README.md) / [sweep_hit](../sweep_hit/README.md) / [collision_hit](../collision_hit/README.md)
