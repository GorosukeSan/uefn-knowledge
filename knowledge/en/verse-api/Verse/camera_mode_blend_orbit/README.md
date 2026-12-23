# camera_mode_blend_orbit

> Summary: Camera mode blend that attempts to orbit around the camera's pivot point.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera mode blend that attempts to orbit around the camera's pivot point.
camera_mode_blend_orbit<native><public> := class<concrete>(camera_mode_blend):
    # The underlying blend used by the orbit blend. This controls how the interpolation is performed during the orbit blend.
    DrivingBlend<native><public>:camera_mode_blend = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DrivingBlend` | `DrivingBlend<native><public>:camera_mode_blend = external {}` | The underlying blend used by the orbit blend. This controls how the interpolation is performed during the orbit blend. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default and specified DrivingBlend of camera_mode_blend_orbit{}` → `defaultDriving=linear set=linear`
