# vector3.MakeUnitVector

> Summary: Returns a `vector3` with the same direction and length 1. Use it to take only the direction out of the offset between two points.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
Use it when direction and distance are decided separately, such as "move 2 m toward the target" or "push away from the center". Because the length is 1, the number you multiply by is the distance. For an offset of 3 m forward and 4 m left, `Forward` becomes 0.6 and `Left` 0.8.

## Zero length
A zero-length `vector3` has no direction. This function does not fail for it. All three components become `NaN`. Check before calling, so that a `NaN` position never reaches `SetGlobalTransform`.

This happens when two things are at the same place, or when you pass the velocity of something that has stopped. The next example decides in advance which direction to use when the two overlap.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Places a marker at a fixed distance from this device, toward whoever pressed the button
direction_marker_device := class(creative_device):

    @editable
    AskButton:button_device = button_device{}

    @editable
    Marker:creative_prop = creative_prop{}

    # Distance from the device to the marker (cm)
    @editable
    MarkerDistance:float = 150.0

    OnBegin<override>()<suspends>:void =
        AskButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Center := GetGlobalTransform().Translation
            Direction := GetDirection(Center, Character.GetGlobalTransform().Translation)
            NewTransform := transform:
                Translation := Center + Direction * MarkerDistance
                Rotation := Marker.GetGlobalTransform().Rotation
                Scale := Marker.GetGlobalTransform().Scale
            Marker.SetGlobalTransform(NewTransform)

    # Returns forward when the two points overlap and there is no direction
    GetDirection(From:vector3, To:vector3)<reads>:vector3 =
        Offset := To - From
        if (Offset.IsAlmostZero[1.0]):
            vector3{Forward := 1.0}
        else:
            Offset.MakeUnitVector()
```

The 1.0 passed to `IsAlmostZero` is 1 cm. Very close to zero the direction jitters, so the check leaves a little room.

`MakeUnitVector[]` in `/UnrealEngine.com/Temporary/SpatialMath` fails when the length is close to 0. If you port old code by only changing `[]` to `()`, the branch that handled the failure disappears, so add a check like the one above.

## Declaration
```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
(V:vector3).MakeUnitVector<public>()<reads><predicts>:vector3 = external {}
```

## Related
- [vector3](README.md)
- [The two SpatialMath modules](../../UnrealEngine/SpatialMath/README.md)
