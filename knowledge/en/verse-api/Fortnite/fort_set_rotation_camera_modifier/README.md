# fort_set_rotation_camera_modifier

> Summary: Camera modifier that sets the camera's rotation, replacing whatever the camera state arrived with rather than offsetting it. The rotation is always in global-space.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's rotation, replacing whatever the camera state arrived with rather than offsetting it. The rotation is always in global-space.
fort_set_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space rotation to set on the camera.
    var Rotation<native><public>:(/Verse.org/SpatialMath:)rotation = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Rotation` `@editable` | `var Rotation<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The global-space rotation to set on the camera. |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default Rotation and Evaluate of fort_set_rotation_camera_modifier{} (input yaw 30)` → `defaultRotation=(yaw=0.000000,pitch=0.000000,roll=0.000000) evaluatedRot=(yaw=30.000000,pitch=0.000000,roll=0.000000) loc=(1.000000,2.000000,3.000000)`
- Partially verified (v44.00, in the editor): `Evaluate with Rotation yaw90 pitch-20 → set to yaw-45 and again` → `set90/-20=(yaw=30.000000,pitch=0.000000,roll=0.000000) loc=(1.000000,2.000000,3.000000) afterSetMinus45=(yaw=30.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `Stack set_rotation (yaw 0) and offset (Forward 100, CameraSpace) on a yaw 90 camera in different orders` → `offsetThenSetRot=(-100,0,0)y0p0 setRotThenOffset=(0,0,100)y0p0`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): the camera position stayed the same and only the orientation became the specified yaw 90. Overview → SceneGraphCameras
