# SceneGraph.CloneCameraState

> Summary: Constructor that clones an existing camera_state. Useful for writing camera modifiers as it makes it easier to create a camera_state that is a copy of another with some values modified.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Constructor that clones an existing camera_state. Useful for writing camera modifiers as it makes it easier to create a camera_state that is a copy of another with some values modified.
CloneCameraState<constructor><public>(CameraState:camera_state)<computes>:camera_state = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CloneCameraState of a camera_state and the position, Yaw, projection, and Lens focal length` → `loc=(L=1.000000,U=2.000000,F=3.000000) yaw=45.000000 proj=Perspective lensFocal=12.000000`
