# lock_device

> Summary: Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
lock_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Lock](Lock.md) | Locks the door. `Agent` is the instigator of the action. |
| [Unlock](Unlock.md) | Unlocks the door. `Agent` is the instigator of the action. |
| [ToggleLocked](ToggleLocked.md) | Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action. |
| [Open](Open.md) | Opens the door. `Agent` is the instigator of the action. |
| [Close](Close.md) | Closes the door. `Agent` is the instigator of the action. |
| [ToggleOpened](ToggleOpened.md) | Toggles between `Open` and `Close`. `Agent` is the instigator of the action. |
