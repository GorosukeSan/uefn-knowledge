# player_input

> Summary: The per-player input manager. Get one for a player with 'GetPlayerInput', then use it to:   * Turn input mappings on or off for that player with 'AddInputMapping' / 'RemoveInputMapping'.   * Get the 'input_events' object for an 'input_action' with 'GetInputEvents', and subscribe to its events to react to that input. An input_action only generates events for a player while at least one input_mapping that references it is active on that player.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Input`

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

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PreferredInputMethod` | `var<internal> PreferredInputMethod<native><public>:input_method = external {}` | The player's current preferred input method, updated when the player switches between keyboard/mouse, gamepad, or touch. |
| `AvailableInputDevices` | `var<internal> AvailableInputDevices<native><public>:available_input_devices = external {}` | The set of input devices currently available to the player, updated at runtime as devices connect or disconnect. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddInputMapping](AddInputMapping.md) | Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events. |
| [RemoveInputMapping](RemoveInputMapping.md) | Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and |
| [GetInputEvents](GetInputEvents.md) | Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on cli |
| [Subscribe](Subscribe.md) | Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority ord |
| [AddMapping](AddMapping.md) | Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enab |

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# 入力方法を読み、メニューのマッピングを足す
Setup(P:player):void =
    if (I := GetPlayerInput[P]):
        if (I.PreferredInputMethod = input_method.Touch):
            I.AddInputMapping(TouchMapping)
        I.AddInputMapping(MenuNavigationMapping)
```
