# SpatialMath.MakeShortestRotationBetween

> Summary: Builds the shortest rotation that turns one direction into another. It is the usual way to make something face a target.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
Use it when you know where the target is and want to face it. Pass the current forward direction first and the wanted direction second. The front of an entity is `Forward`, so the first argument is usually `vector3{Forward := 1.0}`.

The lengths do not matter, so you can pass the difference of two positions as it is.

## How to use it
This component keeps a guide facing the nearest player, turning only left and right.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

face_nearest_component<public> := class<final_super>(component):

    # Only players closer than this (cm)
    @editable
    NoticeDistance:float = 1000.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(0.0)
            if (Target := FindNearestPosition[]):
                FaceTo(Target)

    # Fails when no active player is near
    FindNearestPosition()<transacts><decides>:vector3 =
        Here := Entity.GetGlobalTransform().Translation
        var Nearest:?vector3 = false
        var NearestDistance:float = NoticeDistance
        for:
            Player : Entity.GetPlayspaceForEntity[].GetPlayers()
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Position := Character.GetGlobalTransform().Translation
            PlayerDistance := Distance(Here, Position)
            PlayerDistance < NearestDistance
        do:
            set Nearest = option{Position}
            set NearestDistance = PlayerDistance
        Nearest?

    FaceTo(Target:vector3):void =
        Current := Entity.GetGlobalTransform()
        Offset := Target - Current.Translation
        FlatOffset := vector3{Forward := Offset.Forward, Left := Offset.Left}
        if (not FlatOffset.IsAlmostZero[1.0]):
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := MakeShortestRotationBetween(vector3{Forward := 1.0}, FlatOffset)
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

`FlatOffset` leaves out `Up`, so the guide does not lean back when the player is higher up. For something that also aims up and down, such as a turret, pass `Offset` itself.

## Behavior and notes
- A zero-length `vector3` does not fail. You get a rotation with no turn, which looks like suddenly facing the default direction. The example does nothing while the two overlap, so the current orientation stays.
- Turning to exactly the opposite direction is the same distance either way, and the function decides the axis. To choose it yourself, build the turn with `MakeRotationDegrees(Axis, 180.0)`.
- It only decides where the front points and does not keep the top upright. If a tilt shows when aiming diagonally upward, split the direction into yaw and pitch and use [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md).
- The change is instant. To turn gradually, use the result as the destination of [Slerp](Slerp.md).
- For the turn that takes one orientation `A` to another `B` (both `rotation`), write `A.Invert() * B`.

## Declaration
```verse
@vm_no_effect_token
# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that:
# `InitialVector * MakeShortestRotationBetween(InitialVector, FinalVector) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngleRadians()` is as small as possible.
MakeShortestRotationBetween<native><public>(InitialVector:vector3, FinalVector:vector3)<reads><converges><predicts>:rotation
```

## Related
- [rotation](../rotation/README.md)
- [Chase the nearest player](../../../uefn/06_Samples/ChasePlayer.md)
