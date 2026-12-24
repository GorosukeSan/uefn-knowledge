# rotation.GetYawPitchRollDegrees

> Summary: Splits an orientation into three angles: left/right (yaw), up/down (pitch) and tilt (roll). Handy when you only want the left/right part.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
Use it to take only the left/right direction out of a player's view and turn a sign or a vehicle the same way. If you pass the view rotation as it is, the sign tilts as far as the player looks up.

If you only need the facing direction as a `vector3`, `GetForwardAxis()` is simpler.

## How to use it
The result is a tuple of three `float` values: `(0)` is yaw, `(1)` is pitch, `(2)` is roll. This device turns a prop the same way the player who pressed the button is looking.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

signpost_device := class(creative_device):

    @editable
    AimButton:button_device = button_device{}

    @editable
    Signpost:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        AimButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            ViewAngles := Character.GetGlobalViewTransform().Rotation.GetYawPitchRollDegrees()
            Current := Signpost.GetGlobalTransform()
            NewTransform := transform:
                Translation := Current.Translation
                # Keep only left/right; no pitch or roll
                Rotation := MakeRotationFromYawPitchRollDegrees(ViewAngles(0), 0.0, 0.0)
                Scale := Current.Scale
            Signpost.SetGlobalTransform(NewTransform)
```

Yaw is positive to the right and pitch is positive upward. [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) follows the same convention, so you can pass the values straight back.

## Behavior and notes
The results are limited to a range, so you do not always get back the numbers you put in. The orientation is the same, and rebuilding from the results restores it.

| Built with (v44.00) | Returned |
| --- | --- |
| yaw 200 | yaw -160 |
| yaw 540 | yaw 180 |
| pitch 120 | yaw 180, pitch 60, roll -180 |

For a rotation that points almost straight up or down (beyond a pitch of about ±89.9), pitch is returned as ±90 and roll as 0, and the remaining turn goes into yaw.

You therefore cannot count turns with these values. To count past a full turn, keep the angle in your own `float` variable and build the rotation from it.

Subtracting two yaw values is also unsafe: 179 and -179 differ by 358. Use `AngularDistanceDegrees` for the difference between two orientations.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Degrees version of `GetYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollDegrees<native><public>()<reads><converges><predicts>:tuple(float, float, float)
```

## Related
- [rotation](README.md)
- [fort_character.GetGlobalViewTransform](../../Fortnite/fort_character/README.md)
