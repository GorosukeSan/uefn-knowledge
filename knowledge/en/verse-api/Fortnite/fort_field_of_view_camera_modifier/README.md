# fort_field_of_view_camera_modifier

> Summary: Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
fort_field_of_view_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @experimental
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 degrees.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `FieldOfView` `@editable` | `var FieldOfView<native><public>:float = external {}` | Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 de |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default FieldOfView of fort_field_of_view_camera_modifier{} and the focal length after Evaluate (input is the default lens and sensor)` → `defaultFov=1.570796 inFocal=12.000000 outFocal=12.000000 sensor=24.000000`
- Partially verified (v44.00, in the editor): `Focal length Evaluated with FieldOfView π/2 and π/3 (12 and 20.78 for a sensor width of 24mm)` → `fov90deg focal=12.000000 fov60deg focal=12.000000`
- Partially verified (v44.00, in the editor): `Evaluate with FieldOfView 0 / 4.0 (229 degrees) / 90.0 (meant as degrees) (the digest says it is clamped to 1 to 179 degrees)` → `fov0 focal=12.000000 fov4rad focal=12.000000 fov90(deg-like) focal=12.000000 readBack0=0.000000`
- Partially verified (v44.00, in the editor): `Focal length when passed through an Orthographic camera_state, set FieldOfView and read back` → `ortho focal=12.000000 afterSet=1.570796 focalAfterSet=12.000000`
