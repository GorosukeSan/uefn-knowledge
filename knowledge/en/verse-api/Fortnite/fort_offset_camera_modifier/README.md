# fort_offset_camera_modifier

> Summary: Camera modifier that offsets the camera in the specified space.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that offsets the camera in the specified space.
fort_offset_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The translation offset to apply to the camera.
    var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # The rotation offset to apply to the camera.
    var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}

    @editable
    # The space in which to apply the offset.
    OffsetSpace<native><public>:fort_camera_offset_space = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TranslationOffset` `@editable` | `var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The translation offset to apply to the camera. |
| `RotationOffset` `@editable` | `var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The rotation offset to apply to the camera. |
| `OffsetSpace` `@editable` | `OffsetSpace<native><public>:fort_camera_offset_space = external {}` | The space in which to apply the offset. |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults and Evaluate of fort_offset_camera_modifier{}` → `default translation=(0.000000,0.000000,0.000000) rotation=(yaw=0.000000,pitch=0.000000,roll=0.000000) space=CameraSpace evaluated=(1.000000,2.000000,3.000000)`
- Partially verified (v44.00, in the editor): `Evaluate Forward+100 in Global / Camera / Pivot space on a yaw 90 camera (origin)` → `global=(0.000000,0.000000,0.000000) camera=(0.000000,0.000000,0.000000) pivot=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Evaluate yaw30 with RotationOffset yaw10 (Camera space) → set TranslationOffset and at the origin` → `rot30+10=(yaw=30.000000,pitch=0.000000,roll=0.000000) afterSetUp5=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Evaluate set translation (Up100) and offset (Up+5, Global) on a generic stack in different orders` → `setThenOffset=(0.000000,0.000000,0.000000) offsetThenSet=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Change the offset while shown (set TranslationOffset) → remove the modifier with Cancel (every 0.15 seconds)` → `up100=(0,100,0)y0p0 set300: (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 removed: (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0`
- Partially verified (v44.00, in the editor): `Remove the offset (Global Up 300) with Cancel while shown → read every 0.5 seconds for 6 seconds. AddModifier another offset → every 0.5 seconds for 4 seconds` → `up300=(0,300,0)y0p0 removed: (0,300,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 added150: (0,0,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): with GlobalSpace Up 200, the camera rose by 200. Overview → SceneGraphCameras
- Partially verified (v44.00, in the editor): while shown, removing with Cancel or adding with AddModifier was reflected in the view in 0.5 to 1 second.
