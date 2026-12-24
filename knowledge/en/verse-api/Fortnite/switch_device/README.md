# switch_device

> Summary: A switch that remembers whether it is on or off. Players can operate it, and so can your code.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for things like a power switch or a lever, where the current state matters later. If you only need the moment of the press, [button_device](../button_device/README.md) is simpler. Compared with keeping a `logic` variable, the device also takes care of the prompt, a timed reset and saving.

## How to use it
`TurnedOnEvent` and `TurnedOffEvent` report the change, and `GetCurrentState[]` reads the current state. It succeeds when on and fails when off.

This example keeps a gate open only while the generator switch is on.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

power_gate_device := class(creative_device):

    @editable
    PowerSwitch:switch_device = switch_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            PowerSwitch.TurnedOnEvent.Subscribe(OnTurnedOn)
            PowerSwitch.TurnedOffEvent.Subscribe(OnTurnedOff)
        # Match the gate to the initial state
        if (PowerSwitch.GetCurrentState[]):
            Gate.Disable()
        else:
            Gate.Enable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnTurnedOn(Agent:agent):void =
        Gate.Disable()

    OnTurnedOff(Agent:agent):void =
        Gate.Enable()
```

The gate is matched to `GetCurrentState[]` at the start because the events arrive only on a change. Without it, a switch that starts on would leave the gate closed.

### Switching from code
Use `TurnOn(Agent)`, `TurnOff(Agent)` or `ToggleState(Agent)` to say whose action it was, and `SetState(true)` to just set a value. In v44.00, the first three also sent `TurnedOnEvent` or `TurnedOffEvent` once each.

### Going back after a while
With `SetStateResetTime(seconds)`, the switch returns to its default that long after a change. The value is kept between the minimum and maximum defined in the device. `GetCurrentResetTime()` tells how many seconds are left. A new value applies from the next change, not to a reset already counting down. `0.0` turns the reset off.

### A separate state per player
Set *Store State Per Player* to *Yes* to give each player their own state. Then use `GetCurrentState[Agent]` and `SetState(Agent, …)`. Read the seconds left with `GetCurrentResetTime(Agent)` too, because the digest says the version without an `Agent` returns `-1.0` with *Yes*.

With *No*, passing an `Agent` still changes the shared state. In v44.00, `SetState(Agent, true)` for one player turned the shared state on as well. A time set for one player with `SetStateResetTime(Agent, …)` was also returned by `GetStateResetTime` for the shared state and for other players. `IsStatePerAgent[]` tells you which setting is active.

## Behavior and notes
- Calling `TurnOn(Agent)` or `SetState(true)` while the device was disabled left it off (v44.00).
- `GetCurrentResetTime()` and `GetStateResetTime()` return `-1.0` when no reset is in use. Before you show the seconds on screen, check that the value is 0 or more. `GetCurrentResetTime` cannot be called inside an `if` condition, so store it in a variable and compare that.
- `CheckState(Agent)` sends `IfOnWhenCheckedEvent` or `IfOffWhenCheckedEvent` depending on the state. It is meant for branching between devices bound in the editor. Within Verse, `GetCurrentState[]` is enough.

## Declaration
```verse
# Used to allow agents to turn other linked devices on/off or other custom state changes.
switch_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the switch is turned on by the specified `agent`.
    # Sends the `agent` that turned on the device.
    TurnedOnEvent<public>:listenable(agent) = external {}

    # Signaled when the switch is turned off by the specified `agent`.
    # Sends the `agent` that turned off the device.
    TurnedOffEvent<public>:listenable(agent) = external {}

    # Signaled if the switch is on when the state is checked.
    IfOnWhenCheckedEvent<public>:listenable(tuple()) = external {}

    # Signaled if the switch is off when the state is checked.
    IfOffWhenCheckedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the switch state is saved.
    StateSaveEvent<public>:listenable(tuple()) = external {}

    # Signaled when the switch state changes.
    StateChangesEvent<public>:listenable(tuple()) = external {}

    # Signaled when the switch state is loaded by the specified `agent`.
    # Sends the `agent` that loaded the state on the device.
    StateLoadEvent<public>:listenable(agent) = external {}

    # Signaled when the persistent data is cleared by the specified `agent`.
    # Sends the `agent` that cleared persistent data on the device.
    ClearEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Turns on this device with `Agent` acting as the instigator of the action.
    TurnOn<public>(Agent:agent):void = external {}

    # Turns off the device with `Agent` acting as the instigator of the action.
    TurnOff<public>(Agent:agent):void = external {}

    # Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action.
    ToggleState<public>(Agent:agent):void = external {}

    # Loads the device state with `Agent` acting as the instigator of the action.
    LoadState<public>(Agent:agent):void = external {}

    # Saves the device state with `Agent` acting as the instigator of the action.
    SaveState<public>(Agent:agent):void = external {}

    # Loads the device state for all players.
    LoadStateForAll<public>():void = external {}

    # Saves the device state for all players
    SaveStateForAll<public>():void = external {}

    # Checks the device state with `Agent` acting as the instigator of the action.
    CheckState<public>(Agent:agent):void = external {}

    # Clears persistence data for `Agent`.
    ClearPersistenceData<public>(Agent:agent):void = external {}

    # Clears persistence data for all `agent`s.
    ClearAllPersistenceData<public>():void = external {}

    # Succeeds if the current state of this switch is on, fails otherwise. Use this overload  of `GetCurrentState` when this device has *Store State Per Player* set to *Yes*.
    GetCurrentState<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the current state of this switch is on, fails otherwise. Use this overload  of `GetCurrentState` when this device has *Store State Per Player* set to *No*.
    GetCurrentState<public>()<transacts><decides>:void = external {}

    # Query whether this device has a single global on/off state, or has a personalized on/off state for each individual agent.
    IsStatePerAgent<public>()<transacts><decides>:void = external {}

    # Sets the *Interaction Time* required to activate this device (in seconds).
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the *Interaction Time* required to activate this device (in seconds).
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the *Turn On Text* to be displayed to a user when the switch is currently off, and offers an interaction to switch it on. Clamped to 150 characters.
    SetTurnOnInteractionText<public>(Text:message):void = external {}

    # Sets the *Turn Off Text* to be displayed to a user when the switch is currently on, and offers an interaction to switch it off. Clamped to 150 characters.
    SetTurnOffInteractionText<public>(Text:message):void = external {}

    # Sets the state of the switch to a specific value for a specific `Agent`.
    #  Use when the device has *Store State Per Player* set to *Yes*.
    SetState<public>(Agent:agent, State:logic):void = external {}

    # Sets the state of the switch to a specific value.
    #  Use when the device has *Store State Per Player* set to *No*.
    SetState<public>(State:logic):void = external {}

    # Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device.
    #  This will not apply to any state reset timers currently in effect.
    #  Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
    SetStateResetTime<public>(Time:float):void = external {}

    # Updates the *State Reset Time* for the device, in seconds,for a specific player (if *Store State Per Player* is *Yes*), clamped to the Min and Max defined in the device.
    #  This will not apply to any state reset timers currently in effect.
    #  Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
    SetStateResetTime<public>(Agent:agent, Time:float):void = external {}

    # Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used.
    GetStateResetTime<public>()<transacts>:float = external {}

    # Returns the value of *State Reset Time*, in seconds, for the device, for a specific player. Returns -1.0 if *State Reset Time* is not used.
    GetStateResetTime<public>(Agent:agent)<transacts>:float = external {}

    # Returns the time, in seconds, before the switch will reset itself to default.
    #  Returns -1.0 if *Store State Per Player* is *Yes* or if  there is no active reset timer.
    GetCurrentResetTime<public>():float = external {}

    # Returns the time, in seconds, before the switch will reset itself to default for *Agent*.
    #  Returns -1.0 if there is no active reset timer.
    GetCurrentResetTime<public>(Agent:agent):float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TurnedOnEvent` | `listenable(agent)` | Signaled when the switch is turned on by the specified `agent`. Sends the `agent` that turned on the device. |
| `TurnedOffEvent` | `listenable(agent)` | Signaled when the switch is turned off by the specified `agent`. Sends the `agent` that turned off the device. |
| `IfOnWhenCheckedEvent` | `listenable(tuple())` | Signaled if the switch is on when the state is checked. |
| `IfOffWhenCheckedEvent` | `listenable(tuple())` | Signaled if the switch is off when the state is checked. |
| `StateSaveEvent` | `listenable(tuple())` | Signaled when the switch state is saved. |
| `StateChangesEvent` | `listenable(tuple())` | Signaled when the switch state changes. |
| `StateLoadEvent` | `listenable(agent)` | Signaled when the switch state is loaded by the specified `agent`. Sends the `agent` that loaded the state on the device. |
| `ClearEvent` | `listenable(agent)` | Signaled when the persistent data is cleared by the specified `agent`. Sends the `agent` that cleared persistent data on the device. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `TurnOn` | Turns on this device with `Agent` acting as the instigator of the action. |
| `TurnOff` | Turns off the device with `Agent` acting as the instigator of the action. |
| `ToggleState` | Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action. |
| `LoadState` | Loads the device state with `Agent` acting as the instigator of the action. |
| `SaveState` | Saves the device state with `Agent` acting as the instigator of the action. |
| `LoadStateForAll` | Loads the device state for all players. |
| `SaveStateForAll` | Saves the device state for all players |
| `CheckState` | Checks the device state with `Agent` acting as the instigator of the action. |
| `ClearPersistenceData` | Clears persistence data for `Agent`. |
| `ClearAllPersistenceData` | Clears persistence data for all `agent`s. |
| `GetCurrentState` | Succeeds if the current state of this switch is on, fails otherwise. Use this overload  of `GetCurrentState` when this device has *Store State Per Player* set to *Yes*. |
| `IsStatePerAgent` | Query whether this device has a single global on/off state, or has a personalized on/off state for each individual agent. |
| `SetInteractionTime` | Sets the *Interaction Time* required to activate this device (in seconds). |
| `GetInteractionTime` | Returns the *Interaction Time* required to activate this device (in seconds). |
| `SetTurnOnInteractionText` | Sets the *Turn On Text* to be displayed to a user when the switch is currently off, and offers an interaction to switch it on. Clamped to 150 characters. |
| `SetTurnOffInteractionText` | Sets the *Turn Off Text* to be displayed to a user when the switch is currently on, and offers an interaction to switch it off. Clamped to 150 characters. |
| `SetState` | Sets the state of the switch to a specific value for a specific `Agent`. Use when the device has *Store State Per Player* set to *Yes*. |
| `SetStateResetTime` | Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device. This will not apply to any state reset timers currently in effect. Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default. |
| `GetStateResetTime` | Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used. |
| `GetCurrentResetTime` | Returns the time, in seconds, before the switch will reset itself to default. Returns -1.0 if *Store State Per Player* is *Yes* or if  there is no active reset timer. |
