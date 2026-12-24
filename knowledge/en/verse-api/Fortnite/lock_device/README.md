# lock_device

> Summary: Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
| Function | Description (digest) |
| --- | --- |
| `Lock` | Locks the door. `Agent` is the instigator of the action. |
| `Unlock` | Unlocks the door. `Agent` is the instigator of the action. |
| `ToggleLocked` | Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action. |
| `Open` | Opens the door. `Agent` is the instigator of the action. |
| `Close` | Closes the door. `Agent` is the instigator of the action. |
| `ToggleOpened` | Toggles between `Open` and `Close`. `Agent` is the instigator of the action. |
