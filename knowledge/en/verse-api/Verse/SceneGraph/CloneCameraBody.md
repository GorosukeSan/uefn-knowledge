# SceneGraph.CloneCameraBody

> Summary: Constructor that clones an existing camera_body. Useful for writing camera modifiers as it makes it easier to create a camera_body that is a copy of another with some values modified.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Constructor that clones an existing camera_body. Useful for writing camera modifiers as it makes it easier to create a camera_body that is a copy of another with some values modified.
CloneCameraBody<constructor><public>(CameraBody:camera_body)<computes>:camera_body = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Clone camera_body{} and compare SensorWidthMillimeters` → `sensorWidth=24.000000/24.000000`

## Specification
- From a function of `<constructor>` you can delegate with `CloneCameraBody<constructor>(Src)`; fields written before the delegation remain in the copy, and fields not written take the original values (`CloneCameraLens`, UEFN v43.00 editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
MakeWide<constructor>(Src:camera_body) := camera_body:
    SensorWidthMillimeters := 36.0
    CloneCameraBody<constructor>(Src)
```
