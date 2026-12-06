# fort_dolly_framing_camera_modifier

> Summary: Camera modifier that frames a target by moving along a sideways rail (left/right relative to the camera transform) and optionally also up and down.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by moving along a sideways rail (left/right relative to the camera transform) and optionally also up and down.
fort_dolly_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanMoveHorizontally` `@editable` | `CanMoveHorizontally<native><public>:logic = external {}` | Whether the dolly can move horizontally. |
| `CanMoveVertically` `@editable` | `CanMoveVertically<native><public>:logic = external {}` | Whether the dolly can move vertically. |
