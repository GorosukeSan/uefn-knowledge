# fort_character.TeleportTo

> Summary: Moves the character to a position and rotation instantly. Fails when the position is outside the playspace or the body does not fit there.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4400}
# Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void
```

## How to use it
A person or object at the destination can block the move, so give important moves several candidates.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Tries the candidates in order and uses the first one that fits
rescue_point_device := class(creative_device):
    @editable
    RescueButton:button_device = button_device{}

    # Destination markers in order of preference, with collision off
    @editable
    Markers:[]creative_prop = array{}

    OnBegin<override>()<suspends>:void =
        RescueButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            MoveToFirstFree[Character]
        then:
            Print("Moved")
        else:
            Print("No candidate worked")

    MoveToFirstFree(Character:fort_character)<transacts><decides>:void =
        var Moved:logic = false
        for (Marker : Markers):
            Destination := Marker.GetGlobalTransform()
            if (not Moved?, Character.TeleportTo[Destination.Translation, Destination.Rotation]):
                set Moved = true
        Moved?
```

A failed `TeleportTo[]` leaves the character where it was, so the next candidate can be tried straight away. After one success, `not Moved?` rejects the rest. If none worked, the final `Moved?` fails the whole function and the caller goes to `else`.

If the marker prop has collision, you are moving the character inside it: the move fails or the character is pushed out. Turn collision off on markers.

## The view turns too
Yaw and pitch of the rotation apply to the camera as well as the body. Choose the arguments by purpose:

- Move only: pass `Character.GetGlobalViewTransform().Rotation` (the current view) as the rotation
- Turn on the spot: pass `Character.GetGlobalTransform().Translation` (the current position) as the position

## Drifting after the move
Momentum survives the move, so a running player drifts away from the destination. To stop them dead, use a short [PutInStasis](PutInStasis.md) right after the move. In the opposite order `TeleportTo[]` fails.

The call can also succeed without the height changing. For moves that matter, such as sending someone to another area, check the position about 0.2 seconds later ([how to verify the move](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md), section 3).

## Compared with SetGlobalTransform on the entity
`SetGlobalTransform` on the body's entity moves the character too, but use `TeleportTo[]` first, because it fails when the move is not possible.

With either one, a destination above the floor can pull the character back toward the start by up to about 1.5 m (v44.10). Match the destination to the floor height, and read the position afterwards to confirm it.

## Which types to use
The two declarations differ only in argument types. The `/Verse.org/SpatialMath` one is available from v44.00 and accepts values from entities and `GetGlobalTransform()` as they are, so use it in new code.

## Related
- [Teleporting, turning and stasis](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
