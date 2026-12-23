# SceneGraph.CloneCameraLens

> Summary: Constructor that clones an existing camera_lens. Useful for writing camera modifiers as it makes it easier to create a camera_lens that is a copy of another with some values modified.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Constructor that clones an existing camera_lens. Useful for writing camera modifiers as it makes it easier to create a camera_lens that is a copy of another with some values modified.
CloneCameraLens<constructor><public>(CameraLens:camera_lens)<computes>:camera_lens = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CloneCameraLens of a lens with FocalLength 50, FStop 1.4 and BladeCount 9` → `clone: focal=50.000000 fstop=1.400000 squeeze=1.000000 blades=9`

## Specification
- You can delegate from a function of `<constructor>`. You get a copy that differs only in the fields written before the delegation (UEFN v43.00, in the editor: only the focal length was 85 mm, with aperture and the like at the original values).
- A `camera_lens` with a negative focal length (-10), F-number 0 and -1 blades is rejected neither at creation nor at copy, and the copy has the same values (UEFN, in the editor). Copying does not validate values.

## Example
```verse
using { /Verse.org/SceneGraph }
MakeTele<constructor>(Src:camera_lens) := camera_lens:
    FocalLengthMillimeters := 85.0
    CloneCameraLens<constructor>(Src)
```
