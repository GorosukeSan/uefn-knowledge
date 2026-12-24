# lock_device

> Summary: Locks, unlocks, opens and closes a door from Verse. It works only with assets that have a door attached.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a door only certain people can pass or a gate that closes on a timer. To open a wall that has no door, use [barrier_device](../barrier_device/README.md) or [creative_prop](../creative_prop/README.md).

## How to use it
This self-locking door opens for 5 seconds when a button is pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

auto_lock_door_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    Door:lock_device = lock_device{}

    @editable
    OpenSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := OpenButton.InteractedWithEvent.Await()
            Door.Unlock(Agent)
            Door.Open(Agent)
            Sleep(OpenSeconds)
            Door.Close(Agent)
            Door.Lock(Agent)
```

By default the door starts closed and locked.

The lock and the door are separate. Unlocking does not move the door, and closing does not lock it. Call them in pairs: `Unlock` then `Open`, and `Close` then `Lock`.

## Behavior and notes
- Every function takes an `agent` as the person responsible, even when a timer closes the door. The example reuses the person who opened it. If nobody caused it, pick someone from `GetPlayspace().GetPlayers()`.
- No function tells you whether the door is open or locked. `ToggleLocked` and `ToggleOpened` switch to the opposite of the current state, so they do the wrong thing once your assumption is off. Where you need a definite state, use `Lock` or `Close`.

## Declaration
```verse
# Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
lock_device<public> := class<concrete><final>(creative_device_base):
    # Locks the door. `Agent` is the instigator of the action.
    Lock<public>(Agent:agent):void = external {}

    # Unlocks the door. `Agent` is the instigator of the action.
    Unlock<public>(Agent:agent):void = external {}

    # Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action.
    ToggleLocked<public>(Agent:agent):void = external {}

    # Opens the door. `Agent` is the instigator of the action.
    Open<public>(Agent:agent):void = external {}

    # Closes the door. `Agent` is the instigator of the action.
    Close<public>(Agent:agent):void = external {}

    # Toggles between `Open` and `Close`. `Agent` is the instigator of the action.
    ToggleOpened<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Lock` | Locks the door. |
| `Unlock` | Unlocks the door. |
| `ToggleLocked` | Switches the lock to the opposite state. |
| `Open` | Opens the door. |
| `Close` | Closes the door. |
| `ToggleOpened` | Switches the door to the opposite state. |
