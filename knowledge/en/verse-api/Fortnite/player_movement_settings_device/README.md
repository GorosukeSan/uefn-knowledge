# player_movement_settings_device

> Summary: Used to update the player character's movement settings on different movement mode.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to update the player character's movement settings on different movement mode.
player_movement_settings_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device, allowing its properties to affect the registered player characters' movement. |
| [Disable](Disable.md) | Disables this device, revoking its change to the registered player characters. Disabling this does not clear the list of |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it's disabled. |
| [AddTo](AddTo.md) | Adds the movement settings to the provided agent, activating if it is in the highest priority. * The highest priority de |
| [AddToAll](AddToAll.md) | Adds the movement settings to all the agents in the scene, activating if it is in the highest priority. * The highest pr |
| [RemoveFrom](RemoveFrom.md) | Removes the movement settings from the provided agent. Fails if the provided agent doesn't have the movement settings ap |
| [RemoveFromAll](RemoveFromAll.md) | Removes the movement settings from all the active agents. |
| [GetPriority](GetPriority.md) | Returns the priority of the device, the active device in the highest priority will be applied to the provided agents. |
| [GetRegisteredAgents](GetRegisteredAgents.md) | Returns the player agents registered to this device. |
