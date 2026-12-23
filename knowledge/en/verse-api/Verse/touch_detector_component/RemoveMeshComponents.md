# touch_detector_component.RemoveMeshComponents (@experimental)

> Summary: Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers,
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception/touch_detector_component`

## Declaration
```verse
# /Verse.org/Perception/touch_detector_component
# Remove mesh components from the detector's collision-event sources. If the detector currently has active subscribers,
# the collision listeners are re-wired to drop the removed meshes.
RemoveMeshComponents<public>(TargetMeshes:[]mesh_component)<transacts>:void = external {}
```

## Arguments and return values
- `TargetMeshes`: the mesh to remove. All matches with `=` are removed (if the same mesh was added twice, both are removed).
- No return value. Passing a mesh that is not included does nothing.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Remove the mesh from a detector that uses my own cube's mesh (twice)` → `before=1 afterRemove=0 removeAgain=0`

## Specification
- The return value is `void`. Passing a mesh that is not included causes no error (`removeAgain=0` in the editor).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Unwatch(Detector:touch_detector_component, Meshes:[]mesh_component)<transacts>:void =
    Detector.RemoveMeshComponents(Meshes)
```
