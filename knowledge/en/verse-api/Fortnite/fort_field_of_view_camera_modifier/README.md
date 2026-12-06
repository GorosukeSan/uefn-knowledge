# fort_field_of_view_camera_modifier

> Summary: Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
fort_field_of_view_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `FieldOfView` `@editable` | `var FieldOfView<native><public>:float = external {}` | Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 de |

## Behavior in the editor
(Unverified)
