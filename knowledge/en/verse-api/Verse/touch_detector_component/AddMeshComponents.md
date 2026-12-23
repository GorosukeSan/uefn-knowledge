# touch_detector_component.AddMeshComponents (@experimental)

> Summary: Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers,
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception/touch_detector_component`

## Declaration
```verse
# /Verse.org/Perception/touch_detector_component
# Add mesh components to the detector's collision-event sources. If the detector currently has active subscribers,
# the collision listeners are re-wired immediately to include the new meshes.
AddMeshComponents<public>(NewMeshes:[]mesh_component)<transacts>:void = external {}
```

## Arguments and return values
- `NewMeshes`: the mesh to add. It may be another entity's mesh (for uses such as combining several meshes into one detection, like a vehicle, according to the comment on `Meshes` in the digest).
- No return value.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add the mesh of another cube to the detector of an entity without a mesh (the same one twice)` → `before=0 afterAdd=1 afterAddSame=2`

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Watch(Detector:touch_detector_component, Meshes:[]mesh_component)<transacts>:void =
    # 接触を調べるメッシュを足す
    Detector.AddMeshComponents(Meshes)
```
