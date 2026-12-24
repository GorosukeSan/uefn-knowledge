# attribute_evaluator_device

> Summary: Checks whether a player meets conditions such as eliminations or score, and reports pass or fail separately.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when a condition such as "only players with 10 eliminations may pass" should live in the editor settings, so it can change without touching the code. If the condition depends on a Verse variable, a plain `if` is simpler.

## How to use it
Pass a player to `EvaluateAgent`, and the result arrives at `PassEvent` or `FailEvent`. In this example, a player who presses the door button is let through if they meet the condition and told so if they do not.

Every condition is "0 or more" by default, so everyone passes until you change it. To decide by eliminations, enter a number such as 10 in *Min Player Eliminations*. For score, use *Min Player Stat*.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

veteran_door_device := class(creative_device):

    @editable
    DoorButton:button_device = button_device{}

    @editable
    Evaluator:attribute_evaluator_device = attribute_evaluator_device{}

    @editable
    RoomTeleporter:teleporter_device = teleporter_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    DeniedText<localizes>:message = "You do not meet the condition yet"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DoorButton.InteractedWithEvent.Subscribe(OnPressed)
            Evaluator.PassEvent.Subscribe(OnPassed)
            Evaluator.FailEvent.Subscribe(OnFailed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        Evaluator.EvaluateAgent(Agent)

    OnPassed(Agent:agent):void =
        RoomTeleporter.Teleport(Agent)

    OnFailed(Agent:agent):void =
        HUDMessage.Show(Agent, DeniedText)
```

`EvaluateAgent` returns no value. The result comes through the events, which carry the player, so results do not get mixed up when several players press in a row. If two doors share one device, you cannot tell which door a result is for, so place one per door.

It inherits from [trigger_base_device](../trigger_base_device/README.md), so besides `Enable` and `Disable` you can call `SetMaxTriggerCount` (0 to 20, 0 means unlimited) and `SetResetDelay`, the time before it can be used again.

## Declaration
```verse
# Evaluates attributes for `agent` when signaled from other devices. Acts as branching logic, checking whether the `agent` associated with the signal passes all of the tests setup in this device, then sends a signal on either `PassEvent` or `FailEvent`.
attribute_evaluator_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when the `agent` from `EvaluateAgent` passes the requirements specified by this device.
    # Sends the `agent` originally passed to this device in `EvaluateAgent`.
    PassEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` from `EvaluateAgent` fails the requirements specified by this device.
    # Sends the `agent` originally passed to this device in `EvaluateAgent`.
    FailEvent<public>:listenable(agent) = external {}

    # Tests whether the specified agent satisfies the required conditions specified on the device (e.g. eliminations/score), and fires either the `PassEvent` or `FailEvent` accordingly.
    EvaluateAgent<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PassEvent` | `listenable(agent)` | Arrives when the requirements are met. Sends the player passed to `EvaluateAgent`. |
| `FailEvent` | `listenable(agent)` | Arrives when the requirements are not met. Sends the player passed to `EvaluateAgent`. |

## Functions
| Function | Description |
| --- | --- |
| `EvaluateAgent` | Tests the player and sends one of the two events. |

## Related
- [Shared functions (trigger_base_device)](../trigger_base_device/README.md)
