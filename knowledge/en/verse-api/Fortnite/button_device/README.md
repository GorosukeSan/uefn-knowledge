# button_device

> Summary: Used to create a button which can trigger other devices when an agent interacts with it.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to create a button which can trigger other devices when an agent interacts with it.
button_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds.
    # Sends the `agent` that interacted with the button.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
    SetInteractionText<public>(Text:message):void = external {}

    # Sets the duration of the interaction required to activate this device (in seconds).
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the duration of the interaction required to activate this device (in seconds).
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the maximum amount of times this button can be interacted with before it will be disabled.
    #  * `MaxCount` must be between `0` and `10000`.
    #  * `0` indicates no limit on trigger count.
    SetMaxTriggerCount<public>(MaxCount:int):void = external {}

    # Returns the maximum amount of times this button can be interacted with before it will be disabled.
    #  * `GetTriggerMaxCount` will be between `0` and `10000`.
    #  * `0` indicates no limit on trigger count.
    GetMaxTriggerCount<public>()<transacts>:int = external {}

    # Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited.
    GetTriggerCountRemaining<public>()<transacts>:int = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `InteractedWithEvent` | `InteractedWithEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds. Sends the `agent` that interacted with the button. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SetInteractionText](SetInteractionText.md) | Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` character |
| [SetInteractionTime](SetInteractionTime.md) | Sets the duration of the interaction required to activate this device (in seconds). |
| [GetInteractionTime](GetInteractionTime.md) | Returns the duration of the interaction required to activate this device (in seconds). |
| [SetMaxTriggerCount](SetMaxTriggerCount.md) | Sets the maximum amount of times this button can be interacted with before it will be disabled. * `MaxCount` must be bet |
| [GetMaxTriggerCount](GetMaxTriggerCount.md) | Returns the maximum amount of times this button can be interacted with before it will be disabled. * `GetTriggerMaxCount |
| [GetTriggerCountRemaining](GetTriggerCountRemaining.md) | Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if |

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): aimed from 130 cm away and held an E input for 1 second, but InteractedWithEvent did not arrive and no interaction prompt appeared on screen (12 different aims). Behavior when a person presses it is not verified.
