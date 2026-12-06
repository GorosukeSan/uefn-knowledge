# fort_panning_framing_camera_modifier

> Summary: Camera modifier that frames a target by rotating in place.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by rotating in place.
fort_panning_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanYaw` `@editable` | `CanYaw<native><public>:logic = external {}` | Whether the camera can rotate laterally (yaw). |
| `CanPitch` `@editable` | `CanPitch<native><public>:logic = external {}` | Whether the camera can rotate vertically (pitch). |
