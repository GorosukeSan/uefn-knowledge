# SpatialMath.CrossProduct

> Summary: Returns a direction perpendicular to two others. Use it to tell left from right or to find which way a surface faces.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
`DotProduct` tells whether something is in front, but not on which side. Take the cross product of the forward direction and the direction to the target: `Up` is positive when the target is on the left and negative when it is on the right.

It also gives the direction a surface faces (its normal) from three points. The result does not always have length 1, so apply `MakeUnitVector()` before using it as a normal.

## How to use it
This device tells which side of it the player who pressed the button is standing on.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

which_side_device := class(creative_device):

    @editable
    CheckButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        CheckButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Base := GetGlobalTransform()
        if:
            Character := Agent.GetFortCharacter[]
            Offset := Character.GetGlobalTransform().Translation - Base.Translation
            not Offset.IsAlmostZero[1.0]
        then:
            Side := CrossProduct(Base.Rotation.GetForwardAxis(), Offset.MakeUnitVector()).Up
            if (Side > 0.1):
                Print("On the left")
            else if (Side < -0.1):
                Print("On the right")
            else:
                Print("Straight ahead or behind")
```

When the two directions are the same or opposite, the result is (0, 0, 0). Straight ahead and straight behind are neither left nor right, so the example treats a band of 0.1 separately.

## Order and direction
Swapping the arguments flips the result. `Forward` then `Left` gives `+Up`.

When porting code written with X, Y, Z, replace the old `CrossProduct` with `CrossProductLeftHanded`, not with the function of the same name. The left/right axis has the opposite sign, and that version gives the matching result. `CrossProductLeftHanded` is always the reverse of `CrossProduct`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
# Returns the right-handed cross product of `V1` and `V2`.
CrossProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}
```

## Related
- [SpatialMath](README.md)
- [The two SpatialMath modules](../../UnrealEngine/SpatialMath/README.md)
