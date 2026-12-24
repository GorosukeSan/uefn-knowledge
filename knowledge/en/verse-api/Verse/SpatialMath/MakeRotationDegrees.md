# SpatialMath.MakeRotationDegrees

> Summary: Builds a rotation from an axis and an angle. Use it to spin something like a top, open a door or arrange things in a circle.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
Use it when the axis is clear. An upward axis turns left and right, a leftward axis turns up and down, and a forward axis tilts sideways. If you hold left/right and up/down as separate numbers, as for a view, [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) is easier to write.

For the positive direction, point your right thumb along the axis. Your fingers curl the way it turns.

| Axis | At 90 degrees |
| --- | --- |
| `vector3{Up := 1.0}` | What faced forward now faces left |
| `vector3{Left := 1.0}` | What faced forward now faces down |
| `vector3{Forward := 1.0}` | The left side is raised |

## How to use it
This device places everyone evenly around a center, as for a round start, and turns them all inward.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

circle_start_device := class(creative_device):

    @editable
    GatherButton:button_device = button_device{}

    # Radius of the circle (cm)
    @editable
    Radius:float = 400.0

    OnBegin<override>()<suspends>:void =
        GatherButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Center := GetGlobalTransform().Translation
        UpAxis := vector3{Up := 1.0}
        Characters :=
            for:
                Player : GetPlayspace().GetPlayers()
                Character := Player.GetFortCharacter[]
                Character.IsActive[]
            do:
                Character
        # Divide 360 degrees by the number of players
        StepDegrees := 360.0 / (Characters.Length * 1.0)
        for (Index -> Character : Characters):
            Turn := MakeRotationDegrees(UpAxis, StepDegrees * Index)
            StandPosition := Center + vector3{Forward := Radius} * Turn
            FaceCenter := Turn * MakeRotationDegrees(UpAxis, 180.0)
            Moved := logic{Character.TeleportTo[StandPosition, FaceCenter]}
            if (not Moved?):
                Print("Could not move a player")
```

The offset "forward by `Radius`" is rotated by a different angle for each player, which gives points on a circle. `Turn` alone faces outward, so a half turn is added after it to face the center.

## Behavior and notes
- The length of the axis does not matter. `vector3{Up := 5.0}` gives the same rotation.
- A zero-length axis does not fail. It gives a `NaN` rotation. When the axis comes from something like the difference of two points, rule out zero with `IsAlmostZero[]` first.
- Angles above 360 are accepted. A rotation built with 360 looks unrotated but does not equal `IdentityRotation()`. Use `AngularDistanceDegrees` to compare orientations.
- `MakeRotationRadians` differs only in taking the angle in radians.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationRadians`
MakeRotationDegrees<public>(Axis:vector3, Angle:float)<reads><predicts>:rotation = external {}
```

## Related
- [rotation](../rotation/README.md)
- [A continuously rotating obstacle](../../../uefn/06_Samples/RotatingObstacle.md)
