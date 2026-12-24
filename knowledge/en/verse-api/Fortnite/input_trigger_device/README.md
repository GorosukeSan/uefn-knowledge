# input_trigger_device

> Summary: Tells you when a player presses or releases a key or button, and how long it was held.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for actions that should work anywhere with a single key, such as a special move, a signal or holding a key to return to base. The input it listens to is chosen with *Creative Input* in the editor (*Custom 6 (Interact)* by default) and cannot be changed from Verse, so place one device per action.

If the action belongs to a place, a [button_device](../button_device/README.md) also shows a prompt. If you only want to observe actions such as jumping or crouching, [player_input](../../Verse/player_input/README.md) does it without placing a device. To stop the original action as well, use this device and turn on *Consume Input*.

## How to use it
`PressedEvent` arrives on press and `ReleasedEvent` on release. This device sends a player back to base after holding the key for three seconds. Letting go early cancels it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

return_to_base_device := class(creative_device):

    @editable
    Input:input_trigger_device = input_trigger_device{}

    # A teleporter placed at the base
    @editable
    BaseTeleporter:teleporter_device = teleporter_device{}

    @editable
    HoldSeconds:float = 3.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Input.PressedEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        spawn{ReturnAfterHold(Agent)}

    ReturnAfterHold(Agent:agent)<suspends>:void =
        HeldToEnd := race:
            block:
                Sleep(HoldSeconds)
                true
            block:
                WaitRelease(Agent)
                false
        if (HeldToEnd?):
            BaseTeleporter.Teleport(Agent)

    # Waits until this player lets go
    WaitRelease(Agent:agent)<suspends>:void =
        loop:
            Released := Input.ReleasedEvent.Await()
            if (Released(0) = Agent):
                break
```

`race` runs "three seconds pass" against "this player lets go" and returns the `logic` of whichever finishes first. `ReleasedEvent` also arrives when other players let go, so the `loop` compares the player.

If you only need the hold time after release, for example to pick the strength of an attack, no waiting is needed. `ReleasedEvent` sends the number of seconds, so write the handler as `OnReleased(Agent:agent, HeldSeconds:float):void` and branch on the value.

### Limiting who can use it
`Register` and `Unregister` add and remove players from the registered list. How registration is treated depends on *Registered Player Behavior* in the editor: *Require Registered* allows only registered players, and *Ignore Registered* excludes them. With the default *Add Registered*, unregistered players who meet the other conditions can still use the input. [Input and interaction devices](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md) has a sample that allows the input only inside an area.

## Behavior and notes
- In v44.00, `IsHeld` failed when called directly inside a function that received `PressedEvent`. Wait a moment before checking whether the key is still held.
- While disabled, the device ignores input and its HUD prompt does not show.
- Players can rebind the key in their own settings, so do not write a fixed key such as "press E" in your text.

## Declaration
```verse
# Used to listen for the player activating or releasing certain inputs.
# The input is defined by the *Input* option.
# Players can configure the key for the input in the Creative Input Actions section of the Keyboard Settings.
input_trigger_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    # An Input Trigger will listen for inputs from players that meet the device requirements.
    Enable<public>():void = external {}

    # Disables this device.
    # A disabled Input Trigger will not listen for inputs
    # and will never show on the HUD.
    Disable<public>():void = external {}

    # Signaled when the tracked input is pressed by an `agent`.
    # Sends the `agent` that pressed the input.
    PressedEvent<public>:listenable(agent) = external {}

    # Signaled when the tracked input is released by an `agent`.
    # Sends the `agent` that released the input.
    # Sends the `float` duration that the input was held.
    ReleasedEvent<public>:listenable(tuple(agent, float)) = external {}

    # Adds `Agent` to the registered player list.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` from the registered player list.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    Unregister<public>(Agent:agent):void = external {}

    # Clears the list of registered players.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    UnregisterAll<public>():void = external {}

    # Succeeds if `Agent` is currently holding the input.
    IsHeld<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PressedEvent` | `listenable(agent)` | Arrives on press. Sends the player who pressed. |
| `ReleasedEvent` | `listenable(tuple(agent, float))` | Arrives on release. Sends the player and the number of seconds the input was held. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Listens for input from players who meet the device requirements. |
| `Disable` | Stops listening and never shows on the HUD. |
| `Register` | Adds a player to the registered list. |
| `Unregister` | Removes a player from the registered list. |
| `UnregisterAll` | Clears the registered list. |
| `IsHeld` | Succeeds while the player is holding the input. |

## Related
- [Input and interaction devices and components](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
