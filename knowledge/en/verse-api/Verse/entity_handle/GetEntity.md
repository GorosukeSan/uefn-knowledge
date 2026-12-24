# entity_handle.GetEntity

> Summary: Returns the `entity` a handle refers to.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/entity_handle`

## How to use it
When you receive a search result or a perception event, start by turning it into an `entity`.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# The first object ahead that is still in the scene
FindFirstAhead(Mover:entity, Displacement:vector3)<transacts><decides>:entity =
    Others := for:
        Hit : Mover.FindSweepHits(Displacement)
        Other := Hit.TargetMeshHandle.GetEntity[]
        Other.IsInScene[]
    do:
        Other
    Others[0]
```

When it hit a character, you get the character's `entity`, the same one `GetEntity[]` on `fort_character` returns.

## Behavior and notes
It succeeds even for something removed from the scene (v43.12 and v44.00). Success does not mean it is still there, so check `IsInScene[]` before touching it.

When you search with a shape such as `collision_sphere`, `SourceMeshHandle` gives the simulation `entity`, not the one you called it on (v43.12). If you need "self", use the `entity` you already have rather than the handle.

## Declaration
```verse
# /Verse.org/SceneGraph/entity_handle
GetEntity<public>()<decides><reads>:entity = external {}
```
