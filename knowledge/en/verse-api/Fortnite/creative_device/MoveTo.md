# creative_device.MoveTo

> Summary: Moves the device to a destination over the given number of seconds. It waits until the move ends and returns whether the device got there.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when the movement itself should be seen, such as an elevator marker or something that travels back and forth. If the path does not matter, `TeleportTo[]` moves at once and is simpler.

## How to use it
`MoveTo` is `<suspends>`, so call it inside `OnBegin` or a function you `spawn`. The next line runs only after the move has ended. Writing a move up followed by a move down is therefore enough to go back and forth.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

lift_marker_device := class(creative_device):

    @editable
    LiftHeight:float = 300.0

    @editable
    TravelSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        Bottom := GetGlobalTransform()
        Top := transform:
            Translation := Bottom.Translation + vector3{Forward := 0.0, Left := 0.0, Up := LiftHeight}
            Rotation := Bottom.Rotation
            Scale := Bottom.Scale
        loop:
            ReachedTop := TravelTo(Top)
            if (not ReachedTop?):
                break
            ReachedBottom := TravelTo(Bottom)
            if (not ReachedBottom?):
                break
        Print("Stopped: the destination cannot be reached")

    # Returns true on arrival
    TravelTo(Destination:transform)<suspends>:logic =
        case (MoveTo(Destination, TravelSeconds)):
            move_to_result.DestinationReached => true
            move_to_result.WillNotReachDestination => false
```

The result is a `move_to_result`. `WillNotReachDestination` means the device cannot get there, and the reason is written to the UEFN log. This example stops the loop in that case. The result goes into a variable first because a `<suspends>` function cannot be called in an `if` condition.

The top and bottom positions are calculated only once. If you recalculate "300 cm above the current position" each time, the base drifts whenever a move is cut short. Pass the original rotation and scale as well, or they change along with the move.

## Behavior and notes
- In v44.00, a 100 cm move over 0.5 seconds returned `DestinationReached`, and the position had changed by exactly 100 cm.
- To do other work during the move, `spawn` it or put it in a `sync`. Called directly, it holds back the lines after it until the move ends.
- If an animation is playing on this device, calling `MoveTo` stops it and puts it in the `AnimationNotSet` state.
- The destination can be a `transform` of either type: `/Verse.org/SpatialMath` if you build it from `GetGlobalTransform`, or `/UnrealEngine.com/Temporary/SpatialMath` if you build it from `GetTransform`. The former is available to projects uploaded on v40.00 or later.

## Declaration
```verse
# Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

@available {MinUploadedAtFNVersion := 4000}
# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```
