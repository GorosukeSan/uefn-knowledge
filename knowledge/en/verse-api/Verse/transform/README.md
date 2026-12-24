# transform

> Summary: One value that holds a position (`Translation`), an orientation (`Rotation`) and a size (`Scale`). You read it, build it and pass it whenever you move an entity or a device.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
`GetGlobalTransform()` returns this type, and `SetGlobalTransform()` takes it. Entities, devices, props and characters all use the same type for `GetGlobalTransform()`.

| Field | Content | Value when omitted |
| --- | --- | --- |
| `Translation` | Position in centimeters ([vector3](../vector3/README.md)) | The origin |
| `Rotation` | Orientation ([rotation](../rotation/README.md)) | No rotation |
| `Scale` | Size multiplier, one per axis | 1 |

`transform{}` means "at the origin, not rotated, original size". If you fill in only the position and pass it to `SetGlobalTransform`, the orientation and size go back to these defaults. To change one part, read the current value and copy the parts you want to keep.

## How to use it
### Change one part
This component changes only the height and keeps the orientation and size.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# For an entity that enters the scene once. If you remove it and add it back, it rises again
lift_up_component<public> := class<final_super>(component):

    # How far to raise it (cm)
    @editable
    RiseCentimeters:float = 200.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Current := Entity.GetGlobalTransform()
        NewTransform := transform:
            Translation := Current.Translation + vector3{Up := RiseCentimeters}
            Rotation := Current.Rotation
            Scale := Current.Scale
        Entity.SetGlobalTransform(NewTransform)
```

### Find a position relative to something
For a position such as "2 m in front of the device", rotate the offset by the orientation of the device, then add the position of the device. This device moves the player who pressed the button to its front and turns them to face it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

face_to_face_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    # Where to stand, seen from this device (cm)
    @editable
    StandOffset:vector3 = vector3{Forward := 200.0}

    OnBegin<override>()<suspends>:void =
        CallButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Base := GetGlobalTransform()
        StandPosition := Base.Translation + StandOffset * Base.Rotation
        # Half a turn from the device's orientation faces it
        HalfTurn := MakeRotationDegrees(vector3{Up := 1.0}, 180.0)
        Moved := logic:
            Character := Agent.GetFortCharacter[]
            Character.TeleportTo[StandPosition, Base.Rotation * HalfTurn]
        if (not Moved?):
            Print("Could not move the player")
```

`StandOffset * Base.Rotation` makes "forward" mean forward as seen from the device, whichever way it faces. Without the rotation, the player would always be moved 2 m along the world's forward axis.

## Behavior and notes
- Multiplying a `vector3` by a whole `transform` (`Offset * Base`) applies scale, then rotation, then translation. If the target is scaled to 2, a 2 m offset becomes 4 m. To ignore scale, use `Rotation` and `Translation` separately as above.
- The v44.10 digest has no operator that multiplies two `transform` values. Apply them from the inside out: `(Offset * Inner) * Outer`.
- A `transform` cannot be stored in save data. Save a `vector3` when you need to keep a position.
- `/UnrealEngine.com/Temporary/SpatialMath` has a type with the same name, and `GetTransform()` returns that one. Call `GetGlobalTransform()` to get this type ([the two SpatialMath modules](../../UnrealEngine/SpatialMath/README.md)).

## Declaration
```verse
@import_as("/*.FVTransform")
# A combination of scale, rotation, and translation, applied in that order.
transform<native><public> := struct<concrete><computes><predicts><uht_comparable>:
    @editable
    # The location of this `transform`.
    Translation<native><predicts><public>:vector3 = external {}

    @editable
    # The rotation of this `transform`.
    Rotation<native><predicts><public>:rotation = external {}

    @editable
    # The scale of this `transform`.
    Scale<native><predicts><public>:vector3 = external {}
```

## Related
- [entity.SetGlobalTransform](../entity/SetGlobalTransform.md)
- [entity.SetLocalTransform](../entity/README.md)
- [Coordinate systems and conversion from Blueprints](../../../uefn/02_SceneGraphDesign/CoordinatesAndBpConversion.md)
