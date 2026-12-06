# input_trigger_device

> Summary: Used to listen for the player activating or releasing certain inputs. The input is defined by the *Input* option. Players can configure the key for the input in the Creative Input Actions section of the Keyboard Settings.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to listen for the player activating or releasing certain inputs.
# The input is defined by the *Input* option.
# Players can configure the key for the input in the Creative Input Actions section of the Keyboard Settings.
input_trigger_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PressedEvent` | `PressedEvent<public>:listenable(agent) = external {}` | Signaled when the tracked input is pressed by an `agent`. Sends the `agent` that pressed the input. |
| `ReleasedEvent` | `ReleasedEvent<public>:listenable(tuple(agent, float)) = external {}` | Signaled when the tracked input is released by an `agent`. Sends the `agent` that released the input. Sends the `float` duration that the input was held. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. An Input Trigger will listen for inputs from players that meet the device requirements. |
| [Disable](Disable.md) | Disables this device. A disabled Input Trigger will not listen for inputs and will never show on the HUD. |
| [Register](Register.md) | Adds `Agent` to the registered player list. *Registered Player Behavior* determines whether registered players meet the |
| [Unregister](Unregister.md) | Removes `Agent` from the registered player list. *Registered Player Behavior* determines whether registered players meet |
| [UnregisterAll](UnregisterAll.md) | Clears the list of registered players. *Registered Player Behavior* determines whether registered players meet the devic |
| [IsHeld](IsHeld.md) | Succeeds if `Agent` is currently holding the input. |
