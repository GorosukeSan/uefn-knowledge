# fort_boom_arm_camera_modifier

> Summary: Camera modifier that can rotate the camera in yaw and pitch based on player input.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that can rotate the camera in yaw and pitch based on player input.
fort_boom_arm_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The offset of the boom. Rotation occurs at the base (i.e. before the offset).
    var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then there is no limit.
    var MaxForwardInterpolationFactor<native><public>:float = external {}

    @editable
    # The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then there is no limit.
    var MaxBackwardInterpolationFactor<native><public>:float = external {}

    @editable
    # If true, the boom arm's rotation will add to the existing rotation instead of being absolute.
    IsRotationAdditive<native><public>:logic = external {}

    @editable
    # Auto rotation settings
    AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}

    @editable
    # Interpolation settings to use for changing the boom length based on its pivot's movements.
    BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BoomOffset` `@editable` | `var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The offset of the boom. Rotation occurs at the base (i.e. before the offset). |
| `MaxForwardInterpolationFactor` `@editable` | `var MaxForwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then ther |
| `MaxBackwardInterpolationFactor` `@editable` | `var MaxBackwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then the |
| `IsRotationAdditive` `@editable` | `IsRotationAdditive<native><public>:logic = external {}` | If true, the boom arm's rotation will add to the existing rotation instead of being absolute. |
| `AutoRotateSettings` `@editable` | `AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}` | Auto rotation settings |
| `BoomLengthInterpolationSettings` `@editable` | `BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use for changing the boom length based on its pivot's movements. |

## Behavior summary
- Rotation happens at the root, and BoomOffset is added after it (digest). A modifier that rotates yaw / pitch with player input.
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults and Evaluate of fort_boom_arm_camera_modifier{} (input (1,2,3))` → `default offset=(0.000000,0.000000,0.000000) maxFwd=-1.000000 maxBack=-1.000000 additive=f interp=damper(5.000000) evaluated=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `Evaluate at yaw 0 / 90 with BoomOffset (F-300,U+50) → set BoomOffset and` → `yaw0=(0.000000,0.000000,0.000000) yaw90=(0.000000,0.000000,0.000000) afterSet600=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Turn the character to yaw 0, then boom arm (Forward -300, Up 50) on a yaw 90 camera: IsRotationAdditive false / true` → `absolute=(0,50,-300)y0p0 additive=(-300,50,0)y-90p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: critical damper 3, MaxForward / MaxBackwardInterpolationFactor 0.5` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,50)y0p0 (0,0,71)y0p0 (0,0,83)y0p0 (0,0,106)y0p0 (0,0,117)y0p0 (0,0,136)y0p0 (0,0,144)y0p0 (0,0,158)y0p0 (0,0,163)y0p0 (0,0,173)y0p0 (0,0,177)y0p0 (0,0,183)y0p0 (0,0,186)y0p0 (0,0,188)y0p0 (0,0,191)y0p0 (0,0,194)y0p0 (0,0,195)y0p0 (0,0,196)y0p0 (0,0,197)y0p0 | settled=(0,0,200)y0p0`
- Partially verified (v44.00, in the editor): `Switch cameras every 14 seconds and capture the screen (FOV, offset, set_rotation, panning, dolly, boom arm and 4 kinds of auto rotation. walkd presses D for 2.5 seconds)` → `done`
- Verified (v44.00, in the editor; GetGlobalViewTransform and the screen): with Forward -400 and Up 100 after attach, it viewed the character from behind and above. It follows when the character runs. Overview → SceneGraphCameras
