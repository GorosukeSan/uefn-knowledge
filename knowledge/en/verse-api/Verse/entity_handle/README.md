# entity_handle

> Summary: A reference to a particular `entity`. `GetEntity[]` returns the `entity` it refers to.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Hit results and sight or hearing events use it to tell you who was involved. Take the `entity` out with `GetEntity[]` right away and work with that.

## How to use it
This removes whatever a handle refers to, if it is still in the scene.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

RemoveTarget(Handle:entity_handle):void =
    if:
        Target := Handle.GetEntity[]
        Target.IsInScene[]
    then:
        Target.RemoveFromParent()
```

[component_handle](../component_handle/README.md) and [mesh_part_handle](../mesh_part_handle/README.md) are built on this type, so you can pass either of them to this function. In the other direction, cast with `mesh_part_handle[Handle]` to see whether an `entity_handle` you received refers to a mesh.

## Behavior and notes
- `GetEntity[]` succeeds even after the target has left the scene (v43.12 and v44.00). Check `IsInScene[]` before touching it.
- You cannot compare handles or use them as `map` keys. To remember something for each target, use the `entity` as the key.
- `entity_handle{}` does not work (error V3593). To make one from your own `entity`, use `MakeEntityHandle(Entity)`. It is experimental, so an island that uses it cannot be published (v44.10).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

## Functions
| Function | Description |
| --- | --- |
| [GetEntity](GetEntity.md) | Returns the `entity`. Fails when it cannot |

## Related
- [component_handle](../component_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
