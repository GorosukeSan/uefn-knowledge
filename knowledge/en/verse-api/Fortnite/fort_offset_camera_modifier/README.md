# fort_offset_camera_modifier

> Summary: Camera modifier that offsets the camera in the specified space.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that offsets the camera in the specified space.
fort_offset_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TranslationOffset` `@editable` | `var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The translation offset to apply to the camera. |
| `RotationOffset` `@editable` | `var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The rotation offset to apply to the camera. |
| `OffsetSpace` `@editable` | `OffsetSpace<native><public>:fort_camera_offset_space = external {}` | The space in which to apply the offset. |
