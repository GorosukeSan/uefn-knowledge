# shooting_range_target_track_device

> Summary: A shooting target that moves along a rail.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players should aim at a moving target. Raising it, lowering it and receiving hits work the same as on the fixed [shooting_range_target_device](../shooting_range_target_device/README.md). This page covers the rail.

## How to use it
The target moves back and forth after the start and stops when it is knocked down.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

moving_target_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Target:shooting_range_target_track_device = shooting_range_target_track_device{}

    # Seconds one trip along the rail takes
    @editable
    TripSeconds:float = 4.0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            Target.Reset()
            Target.EnableTrackMovement()
            race:
                Target.KnockdownEvent.Await()
                MoveBackAndForth()
            Target.DisableTrackMovement()

    MoveBackAndForth()<suspends>:void =
        loop:
            Target.MoveToEnd()
            Sleep(TripSeconds)
            Target.MoveToStart()
            Sleep(TripSeconds)
```

By default, the target keeps moving by itself from the start of the game. To move it from code, turn off *Active at Game Start*, *Continuous Movement* and *Move on Proximity* in the Details panel. The rail is only one tile long (*Length*), so make it longer and put the time one trip takes into `TripSeconds`.

`MoveToEnd` sends the target toward the end of the rail and `MoveToStart` toward the beginning. No event tells you that it arrived (v44.10), so wait for the time one trip takes before turning back.

### Allowing movement and starting it
`EnableTrackMovement` only allows movement; the target does not start moving. Follow it with `ActivateTrack` or `MoveToEnd`. After `DisableTrackMovement`, nothing moves until you allow it again.

## Behavior and notes
- Calling `PopUp` on a target that is already standing does not send `PopUpEvent`. Neither does `PopDown` send its event while the device is disabled (both v44.00).
- A target that was knocked down stands up by itself after two seconds by default. To leave it down, set *Reset Time Type* to *Never*.
- `Reset` returns to the initial pose. Called on a target lying flat, it stood up again and `PopUpEvent` arrived (v44.00).

## Declaration
```verse
# A set of customizable pop up targets that can be hit by players to trigger various events.
shooting_range_target_track_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when target is hit in the bullseye area.
    BullseyeHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by a player.
    HitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by a player.
    KnockdownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves up slightly, making it harder to hit.
    HopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves down slightly, making it harder to hit.
    HopDownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from laying flat to standing upright.
    PopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from standing upright to laying flat.
    PopDownEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the target to its initial settings.
    (/Fortnite.com/Devices/shooting_range_target_track_device:)Reset<public>():void = external {}

    # Moves an active (standing upright) target attached to the track up slightly, in an effort to make it harder to hit
    HopUp<public>():void = external {}

    # Moves an active (standing upright) target attached to the track down slightly, in an effort to make it harder to hit
    HopDown<public>():void = external {}

    # Causes the target attached to the track to transition from lying flat (inactive) to standing upright (active)
    PopUp<public>():void = external {}

    # Causes the target attached to the track to transition from standing upright (active) to lying flat (inactive)
    PopDown<public>():void = external {}

    # Enables movement on the track. This does not start the target moving, it only enables movement.
    EnableTrackMovement<public>():void = external {}

    # Disables movement on the track. This prevents any movement from occurring, until track movement is enabled again.
    DisableTrackMovement<public>():void = external {}

    # Activates the movement track.
    ActivateTrack<public>():void = external {}

    # Deactivates the movement track.
    DeactivateTrack<public>():void = external {}

    # Starts the target moving toward the end of the track.
    MoveToEnd<public>():void = external {}

    # Starts the target moving toward the start of the track.
    MoveToStart<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BullseyeHitEvent` | `listenable(tuple())` | Signaled when the target is hit in the bullseye area. |
| `HitEvent` | `listenable(tuple())` | Signaled when the target is hit by a player. |
| `KnockdownEvent` | `listenable(tuple())` | Signaled when the target is knocked down. The digest gives it the same description as `HitEvent`. |
| `HopUpEvent` | `listenable(tuple())` | Signaled when the target moves up slightly. |
| `HopDownEvent` | `listenable(tuple())` | Signaled when the target moves down slightly. |
| `PopUpEvent` | `listenable(tuple())` | Signaled when the target moves from laying flat to standing upright. |
| `PopDownEvent` | `listenable(tuple())` | Signaled when the target moves from standing upright to laying flat. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Reset` | Resets the target to its initial settings. |
| `HopUp` | Moves a standing target up slightly. |
| `HopDown` | Moves a standing target down slightly. |
| `PopUp` | Raises the target from lying flat to standing upright. |
| `PopDown` | Lays the target flat. |
| `EnableTrackMovement` | Enables movement on the track. This does not start the target moving. |
| `DisableTrackMovement` | Prevents any movement until track movement is enabled again. |
| `ActivateTrack` | Activates the movement track. |
| `DeactivateTrack` | Deactivates the movement track. |
| `MoveToEnd` | Starts the target moving toward the end of the track. |
| `MoveToStart` | Starts the target moving toward the start of the track. |
