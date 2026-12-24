# component_handle.GetComponent

> Summary: Returns the `component` a handle refers to, or fails when it cannot.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/component_handle(t)`

## How to use it
Call it when you want to act on the other side's `component`, for example to recolor the mesh that was hit. If you only need to know which `entity` it was, [GetEntity](../entity_handle/GetEntity.md) is enough.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Hides every mesh that overlaps
HideOverlapping(Center:entity):void =
    for:
        Hit : Center.FindOverlapHits()
        Mesh := Hit.TargetMeshHandle.GetComponent[]
        Mesh.IsInScene[]
    do:
        set Mesh.Visible = false
```

From a [mesh_part_handle](../mesh_part_handle/README.md) you get a `mesh_component`. Cast again if you need a specific mesh type.

## Behavior and notes
It fails in these cases (v43.12).

- The other side was not a mesh, as with a character. `GetEntity[]` still succeeds.
- `SourceMeshHandle` from a search where you passed a shape such as `collision_sphere`. A shape has no `component`.

It succeeds even after the other side has left the scene. If you kept the handle for later, check `IsInScene[]` first, as above.

## Declaration
```verse
# /Verse.org/SceneGraph/component_handle(t)
GetComponent<public>()<decides><reads>:t = external {}
```
