# fort_boom_arm_camera_modifier

> Summary: A camera part that pulls the camera back as if on an arm and lets the player rotate it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
This is the core of a third-person camera. If the player does not need to rotate the view, a shift with [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md) is enough.

## How to use it
Adding "follow, pull back on an arm, avoid walls" in that order makes a third-person camera. This example gives one player a camera 6 m behind them for a while. Each player follows a different target, so each gets their own camera.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/SceneGraphCameras }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

wide_view_component<public> := class<final_super>(component):
    @editable
    BackCentimeters<public>:float = 600.0

    @editable
    UpCentimeters<public>:float = 150.0

    # Called from a button or an item
    ShowFor<public>(Agent:agent, Seconds:float)<suspends>:void =
        if:
            Target := Agent.GetFortCharacter[].GetEntity[]
            Director := GetDirector[Agent]
        then:
            CameraEntity := entity{}
            Camera := perspective_camera_component{Entity := CameraEntity}
            CameraEntity.AddComponents(array{Camera})
            # Put the entity in the scene before adding modifiers
            Entity.AddEntities(array{CameraEntity})
            defer:
                CameraEntity.RemoveFromParent()
            # Wait for it to enter the scene. Modifiers added too early have no effect
            Sleep(0.0)
            AddParts(Camera, Target)
            if (Handle := Director.AddCamera[Camera, 10]):
                defer:
                    Handle.Cancel()
                Sleep(Seconds)

    AddParts(Camera:camera_component, Target:entity):void =
        Follow := fort_attach_to_entity_camera_modifier:
            TargetEntity := Target
            ShouldFollowTranslation := true
            ShouldFollowOrientation := false
        Arm := fort_boom_arm_camera_modifier:
            BoomOffset := vector3{Forward := -BackCentimeters, Up := UpCentimeters}
        Push := fort_collision_push_camera_modifier:
            IgnoreEntitiesAndDescendants := array{Target}
        Camera.CameraModifiers.AddModifier(Follow)
        Camera.CameraModifiers.AddModifier(Arm)
        Camera.CameraModifiers.AddModifier(Push)

    GetDirector(Agent:agent)<transacts><decides>:camera_director_component =
        first:
            Director : Agent.FindDescendantComponents(camera_director_component)
```

The `Sleep(0.0)` after `AddEntities` waits for the entity to enter the scene. In v43.00, modifiers added before that had no effect and the view stayed at the target's feet. Waiting once, then adding the modifiers, then calling `AddCamera[]` works.

`BoomOffset` is the camera's position seen from the base of the arm. Rotation happens at the base, so use a negative `Forward` to pull back.

### Softening the movement
`BoomLengthInterpolationSettings` decides how the camera catches up when the target moves suddenly. The default is [critical damping](../fort_critical_damper_camera_value_interpolation_settings/README.md) with a factor of 5. In v44.00, after moving the target 500 cm at once, the camera caught up like this.

| Interpolation | Catching up over 500 cm |
| --- | --- |
| [pop](../fort_pop_value_camera_value_interpolation_settings/README.md) | Moves in a single step |
| [critical damper](../fort_critical_damper_camera_value_interpolation_settings/README.md) (10) | Caught up in about 1 second |
| critical damper (3) | Took nearly 2 seconds, slowing toward the end |
| [acceleration / deceleration](../fort_acceleration_deceleration_camera_value_interpolation_settings/README.md) (500 / 500 / 400) | Sped up, then slowed down, arriving in about 2 seconds |
| [IIR](../fort_infinite_impulse_response_camera_value_interpolation_settings/README.md) | Still about 80 cm short after 2 seconds |
| [double IIR](../fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md) | Moved only about 20 cm in 2 seconds |

To keep the target from leaving the screen, limit the lag with `MaxForwardInterpolationFactor` and `MaxBackwardInterpolationFactor`. They are multiples of the arm length. With a 300 cm arm and `0.5`, the lag stayed within 150 cm (v44.00). A negative value means no limit.

## Behavior and notes
- With `IsRotationAdditive` set to `false`, the arm's direction comes only from the player's view. With `true` it is added to the rotation from the parts before it, so the player can look around while the camera also turns with the target.
- `AutoRotateSettings` is meant to bring the view back when the player is not turning it ([fort_auto_rotate_camera_modifier_settings](../fort_auto_rotate_camera_modifier_settings/README.md)). In v44.00, with it enabled, running for 4 seconds did not rotate the view. Try it yourself before designing around it.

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
| Field | Type | Description |
| --- | --- | --- |
| `BoomOffset` `@editable` | `vector3` | The camera's position seen from the base (cm). |
| `BoomLengthInterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | How the camera catches up with the target. |
| `MaxForwardInterpolationFactor` `@editable` | `float` | Limit of forward drift, as a multiple of the arm length. Negative means no limit. |
| `MaxBackwardInterpolationFactor` `@editable` | `float` | Limit of backward drift, as a multiple of the arm length. Negative means no limit. |
| `IsRotationAdditive` `@editable` | `logic` | Whether to add to the current rotation or replace it with the player's view direction. |
| `AutoRotateSettings` `@editable` | `fort_auto_rotate_camera_modifier_settings` | Settings for bringing the view back automatically. |

## Related
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [learn: follow camera](https://learn.gorosuke.net/en/input-camera/camera/follow-camera/)
