# player_input

> Summary: The entry point for one player's controls. It gives you the events of actions such as jump and crouch, and turns menu key mappings on and off.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## When to use it
Use it to attach your own behavior to character controls or fixed keys: signal with the crouch button, charge by holding, or switch tabs with E only while a menu is open.

You receive actions such as `Jump` and `NextTab` ([input_action](../input_action/README.md)), not key names. The same code works for players who rebound their keys or play on a gamepad.

To block the original action, or to use a button that is not in the list, look at [input_trigger_device](../../Fortnite/input_trigger_device/README.md), which you place in the level. Events from `player_input` only observe the controls. They do not stop the jump itself.

## How to use it
This device signals each time a player crouches. Players who join later get the same treatment.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Input/Character }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

crouch_signal_device := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
        for (Player : Playspace.GetPlayers()):
            OnPlayerAdded(Player)

    OnPlayerAdded(Player:player):void =
        spawn{WatchPlayer(Player)}

    WatchPlayer(Player:player)<suspends>:void =
        race:
            WatchCrouch(Player)
            WaitUntilLeft(Player)

    WatchCrouch(Player:player)<suspends>:void =
        Input := WaitForInput(Player)
        CrouchEvents := Input.GetInputEvents(Crouch)
        loop:
            CrouchEvents.BeginDetectEvent.Await()
            Print("Signal!")

    # Waits until the input is available
    WaitForInput(Player:player)<suspends>:player_input =
        loop:
            if (Input := GetPlayerInput[Player]):
                return Input
            Sleep(0.5)

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Sleep(1.0)
            if (not GetPlayspace().GetPlayers().Find[Player]):
                break
```

There are three steps: get the entry point with `GetPlayerInput[Player]`, get the events of the action with `GetInputEvents(Crouch)`, then wait for the press.

`GetPlayerInput[]` may fail right after a player joins. Giving up after one try would leave that player without input for the whole session, so the code keeps trying.

For players who leave, `WaitUntilLeft` on the other side of the `race` ends the work. If you use `Subscribe` instead, keep the returned `cancelable` and call `Cancel()` at the same point.

## Input mappings
An action sends events only while an input mapping that contains it is active. Character controls such as jump and crouch are active from the start.

The menu actions in `/Verse.org/Input/UI` start out inactive. Turn them on with `AddInputMapping` and off with `RemoveInputMapping` when you are done. If you subscribed but nothing arrives, check this first. [AddInputMapping](AddInputMapping.md) shows how to write it.

## Current input method
`PreferredInputMethod` tells whether the player is on keyboard, gamepad or touch right now. Use it to choose prompts such as "Press E". It changes when the player switches during play.

`AvailableInputDevices` lists the connected devices. On desktop, `Keyboard` and `Mouse` are always `true`, so it does not tell you what is in use.

## Behavior and notes
- `GetInputEvents` cannot be called in a failure context. Put only `GetPlayerInput[]` in the condition of the `if` and call it in the `then` part.
- Do not remove mappings of character controls. After adding and then removing `TraversalMapping`, its events stopped and the built-in jump stopped working as well (v44.00).
- `/UnrealEngine.com/ControlInput` has a type with the same name, but it is deprecated. Use `/Verse.org/Input`.

### Subscribe and AddMapping (experimental)
`Subscribe` is a newer way to receive controls: they arrive at an `entity` as a [scene_event](../scene_event/README.md). When a receiver with a higher priority returns `true`, lower ones do not get the event, which settles conflicts between menus and gameplay over the same button.

It also needs `AddMapping`. With `Subscribe` alone no events arrive. Both return a `cancelable`, so call `Cancel()` when you finish. In v44.10 they are marked `@experimental`, and islands that use them cannot be published ([usage and limits](../../../uefn/02_SceneGraphDesign/SceneGraphInputSubscription.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# The per-player input manager. Get one for a player with 'GetPlayerInput', then use it to:   * Turn input mappings on or off for that player with 'AddInputMapping' / 'RemoveInputMapping'.   * Get the 'input_events' object for an 'input_action' with 'GetInputEvents', and subscribe to its events to react to that input. An input_action only generates events for a player while at least one input_mapping that references it is active on that player.
player_input<native><public> := class:
    # Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
    AddInputMapping<native><public>(InputMapping:input_mapping):void

    # Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
    RemoveInputMapping<native><public>(InputMapping:input_mapping):void

    # Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on clients.
    GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):input_events(t)

    # The player's current preferred input method, updated when the player switches between keyboard/mouse, gamepad, or touch.
    var<internal> PreferredInputMethod<native><public>:input_method = external {}

    # The set of input devices currently available to the player, updated at runtime as devices connect or disconnect.
    var<internal> AvailableInputDevices<native><public>:available_input_devices = external {}

    @available {MinUploadedAtFNVersion := 4400}
    @experimental
    # Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands.
    # The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
    Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable = external {}

    @available {MinUploadedAtFNVersion := 4400}
    @experimental
    # Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enabled until every hold is released. Canceling the returned cancelable releases this call's hold only. RemoveInputMapping does not release these holds.
    AddMapping<public>(InputMapping:input_mapping)<transacts>:cancelable = external {}
```

## Related
- [input_events (choosing an event, holding)](../input_events/README.md)
- [Input while a menu is open](../../../uefn/03_UI_Presentation/MenuInputMapping.md)
- [learn: receiving input](https://learn.gorosuke.net/en/input-camera/input/player-input/)
