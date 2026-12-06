# switch_device

> Summary: Used to allow agents to turn other linked devices on/off or other custom state changes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to allow agents to turn other linked devices on/off or other custom state changes.
switch_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TurnedOnEvent` | `TurnedOnEvent<public>:listenable(agent) = external {}` | Signaled when the switch is turned on by the specified `agent`. Sends the `agent` that turned on the device. |
| `TurnedOffEvent` | `TurnedOffEvent<public>:listenable(agent) = external {}` | Signaled when the switch is turned off by the specified `agent`. Sends the `agent` that turned off the device. |
| `IfOnWhenCheckedEvent` | `IfOnWhenCheckedEvent<public>:listenable(tuple()) = external {}` | Signaled if the switch is on when the state is checked. |
| `IfOffWhenCheckedEvent` | `IfOffWhenCheckedEvent<public>:listenable(tuple()) = external {}` | Signaled if the switch is off when the state is checked. |
| `StateSaveEvent` | `StateSaveEvent<public>:listenable(tuple()) = external {}` | Signaled when the switch state is saved. |
| `StateChangesEvent` | `StateChangesEvent<public>:listenable(tuple()) = external {}` | Signaled when the switch state changes. |
| `StateLoadEvent` | `StateLoadEvent<public>:listenable(agent) = external {}` | Signaled when the switch state is loaded by the specified `agent`. Sends the `agent` that loaded the state on the device. |
| `ClearEvent` | `ClearEvent<public>:listenable(agent) = external {}` | Signaled when the persistent data is cleared by the specified `agent`. Sends the `agent` that cleared persistent data on the device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [TurnOn](TurnOn.md) | Turns on this device with `Agent` acting as the instigator of the action. |
| [TurnOff](TurnOff.md) | Turns off the device with `Agent` acting as the instigator of the action. |
| [ToggleState](ToggleState.md) | Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action. |
| [LoadState](LoadState.md) | Loads the device state with `Agent` acting as the instigator of the action. |
| [SaveState](SaveState.md) | Saves the device state with `Agent` acting as the instigator of the action. |
| [LoadStateForAll](LoadStateForAll.md) | Loads the device state for all players. |
| [SaveStateForAll](SaveStateForAll.md) | Saves the device state for all players |
| [CheckState](CheckState.md) | Checks the device state with `Agent` acting as the instigator of the action. |
| [ClearPersistenceData](ClearPersistenceData.md) | Clears persistence data for `Agent`. |
| [ClearAllPersistenceData](ClearAllPersistenceData.md) | Clears persistence data for all `agent`s. |
| [GetCurrentState](GetCurrentState.md) | Succeeds if the current state of this switch is on, fails otherwise. Use this overload  of `GetCurrentState` when this d |
| [IsStatePerAgent](IsStatePerAgent.md) | Query whether this device has a single global on/off state, or has a personalized on/off state for each individual agent |
| [SetInteractionTime](SetInteractionTime.md) | Sets the *Interaction Time* required to activate this device (in seconds). |
| [GetInteractionTime](GetInteractionTime.md) | Returns the *Interaction Time* required to activate this device (in seconds). |
| [SetTurnOnInteractionText](SetTurnOnInteractionText.md) | Sets the *Turn On Text* to be displayed to a user when the switch is currently off, and offers an interaction to switch |
| [SetTurnOffInteractionText](SetTurnOffInteractionText.md) | Sets the *Turn Off Text* to be displayed to a user when the switch is currently on, and offers an interaction to switch |
| [SetState](SetState.md) | Sets the state of the switch to a specific value for a specific `Agent`. Use when the device has *Store State Per Player |
| [SetStateResetTime](SetStateResetTime.md) | Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device. This will n |
| [GetStateResetTime](GetStateResetTime.md) | Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used. |
| [GetCurrentResetTime](GetCurrentResetTime.md) | Returns the time, in seconds, before the switch will reset itself to default. Returns -1.0 if *Store State Per Player* i |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `State and settings as placed` → `state=off perAgent=false interaction=0.000000 resetTime=-1.000000 currentReset=-1.000000`
