# component_handle.GetComponent

> Summary: component_handle.GetComponent
> Applies to: UEFN v44.00 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph/component_handle(t)`

## Declaration
```verse
# /Verse.org/SceneGraph/component_handle(t)
GetComponent<public>()<decides><reads>:t = external {}
```

## Arguments and return values
- No arguments.
- Return value: `t` (in `mesh_part_handle`, `mesh_component`). To get a specific mesh type, cast it as in `cube[C]`.

## Failures and effects
- `<decides>`. Because it is `<reads>`, it cannot be called from `<computes>`, but can be called from `<transacts>`.
- When it fails (Verified (v43.12, in the editor)):
  - `SourceMeshHandle` of a query that was passed a volume (`collision_sphere` / `collision_point`, etc.). In this case `SourceComponent` is also false.
  - `TargetMeshHandle` when the other side is a component that is not a mesh (applied to a character). `GetEntity[]` succeeds.
- When it keeps succeeding: after the other side was removed from the scene. The `IsInScene[]` of the returned component failed.

## Behavior in the editor (v43.12)
- Overlap / Sweep between entities:
  - `SourceMeshHandle.GetComponent[]` = the mesh of the entity that called the query. The same as `overlap_hit.SourceComponent`.
  - Same as `TargetMeshHandle.GetComponent[]` = `TargetComponent`.

## Notes
- It is still returned after removal, so when you take it from a held handle, check `IsInScene[]`.

## Example
```verse
for (Hit : Self.Entity.FindOverlapHits()):
    if (MyMesh := Hit.SourceMeshHandle.GetComponent[], OtherMesh := Hit.TargetMeshHandle.GetComponent[]):
        # どの自分のメッシュが、どの相手のメッシュに重なったか
        OnPartOverlap(MyMesh, OtherMesh)
```
