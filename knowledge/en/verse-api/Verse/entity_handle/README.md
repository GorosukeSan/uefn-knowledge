# entity_handle

> Summary: A reference to an entity. Get the entity itself with `GetEntity[]`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Query results and events hand you one to tell you which entity is involved. It is not the entity itself, so take the entity out with `GetEntity[]` before using it.

Normally you take it out right away. Handles cannot be compared or used as map keys. To remember something per target, use the `entity` you took out as the key.

## How to use it
You get one mainly from these three places.

- `SourceMeshHandle` and `TargetMeshHandle` of `overlap_hit`, `sweep_hit` and `collision_hit`. Their type is the derived `mesh_part_handle`
- `DetectedEntity` of perception events, and `GetRepresentedEntity()` of emitters (from v44.00)
- [MakeEntityHandle](../SceneGraph/MakeEntityHandle.md), which makes one from an entity (from v44.00, experimental)

`component_handle(t)` and `mesh_part_handle` derive from `entity_handle`, so you can pass them to arguments of this type as is. You can also cast back, as in `mesh_part_handle[Handle]`.

## Behavior and notes
`GetEntity[]` succeeded even for a target already removed from the scene (v43.12 and v44.00). Getting the entity does not mean it is still in the scene, so check `IsInScene[]` before touching it.

You cannot construct one directly, as in `entity_handle{}`, or inherit from it (error 3593).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description |
| --- | --- |
| [GetEntity](GetEntity.md) | Returns the entity it refers to. Fails if it cannot be accessed. |

## Related
- [component_handle](../component_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
