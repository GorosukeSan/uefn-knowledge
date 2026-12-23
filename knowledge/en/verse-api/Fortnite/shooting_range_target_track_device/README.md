# shooting_range_target_track_device

> Summary: A set of customizable pop up targets that can be hit by players to trigger various events.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BullseyeHitEvent` | `BullseyeHitEvent<public>:listenable(tuple()) = external {}` | Signaled when target is hit in the bullseye area. |
| `HitEvent` | `HitEvent<public>:listenable(tuple()) = external {}` | Signaled when the target is hit by a player. |
| `KnockdownEvent` | `KnockdownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target is hit by a player. |
| `HopUpEvent` | `HopUpEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves up slightly, making it harder to hit. |
| `HopDownEvent` | `HopDownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves down slightly, making it harder to hit. |
| `PopUpEvent` | `PopUpEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves from laying flat to standing upright. |
| `PopDownEvent` | `PopDownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves from standing upright to laying flat. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the target to its initial settings. |
| [HopUp](HopUp.md) | Moves an active (standing upright) target attached to the track up slightly, in an effort to make it harder to hit |
| [HopDown](HopDown.md) | Moves an active (standing upright) target attached to the track down slightly, in an effort to make it harder to hit |
| [PopUp](PopUp.md) | Causes the target attached to the track to transition from lying flat (inactive) to standing upright (active) |
| [PopDown](PopDown.md) | Causes the target attached to the track to transition from standing upright (active) to lying flat (inactive) |
| [EnableTrackMovement](EnableTrackMovement.md) | Enables movement on the track. This does not start the target moving, it only enables movement. |
| [DisableTrackMovement](DisableTrackMovement.md) | Disables movement on the track. This prevents any movement from occurring, until track movement is enabled again. |
| [ActivateTrack](ActivateTrack.md) | Activates the movement track. |
| [DeactivateTrack](DeactivateTrack.md) | Deactivates the movement track. |
| [MoveToEnd](MoveToEnd.md) | Starts the target moving toward the end of the track. |
| [MoveToStart](MoveToStart.md) | Starts the target moving toward the start of the track. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PopUp → number of PopUpEvent / PopDownEvent` → `popUp→ popUp=0 popDown=0`
<!-- CHK:BEGIN -->
