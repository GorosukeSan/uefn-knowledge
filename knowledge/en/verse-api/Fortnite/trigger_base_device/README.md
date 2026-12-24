# trigger_base_device

> Summary: The parent type for triggers. It holds what they share: the count limit, the cooldown and the delay.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). In `@editable`, use one of the types based on it.

- [trigger_device](../trigger_device/README.md): fires when stepped on or when code calls `Trigger`
- [perception_trigger_device](../perception_trigger_device/README.md): fires on seeing or being seen
- [attribute_evaluator_device](../attribute_evaluator_device/README.md): checks whether a player meets conditions

The events that tell you it fired are on each type's page.

## How to use it
This trap fires at most once every two seconds and five times in total. A button refills it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

limited_trap_device := class(creative_device):

    @editable
    TrapTrigger:trigger_device = trigger_device{}

    @editable
    RefillButton:button_device = button_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        TrapTrigger.SetMaxTriggerCount(5)
        TrapTrigger.SetResetDelay(2.0)
        set Subscriptions = array{RefillButton.InteractedWithEvent.Subscribe(OnRefill)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnRefill(Agent:agent):void =
        # Start counting from zero again
        TrapTrigger.Reset()
```

The limit goes from 0 to 20, where `0` means no limit. To count more than 20, handle the event and count in your own variable.

`GetTriggerCountRemaining` returns `0` both when it is used up and when there is no limit. If you show the remaining count, check first that `GetMaxTriggerCount` is not `0`.

### Cooldown and delay
`SetResetDelay` is the time before it can fire again. `SetTransmitDelay` is the time before other devices are told that it fired, and it delays Verse events too. With 0.5 seconds, the event had not arrived after 0.2 seconds but had after 0.8 (v44.00).

## Behavior and notes
- While disabled, it does not fire even if code calls `Trigger` (v44.00).
- The digest says `Reset` sets the remaining count back to `0`. In v44.00, after using up a limit of 2, `Reset` brought it back to 2 and the trigger fired again.

## Declaration
```verse
# Base class for various specialized trigger devices. See also: * `trigger_device` * `perception_trigger_device` * `attribute_evaluator_device`
trigger_base_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
    (/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}

    # Sets the maximum amount of times this device can trigger.
    #  * `0` can be used to indicate no limit on trigger count.
    #  * `MaxCount` is clamped between [0,20].
    SetMaxTriggerCount<public>(MaxCount:int):void = external {}

    # Gets the maximum amount of times this device can trigger.
    #  * `0` indicates no limit on trigger count.
    GetMaxTriggerCount<public>()<transacts>:int = external {}

    # Returns the number of times that this device can still be triggered before hitting `GetMaxTriggerCount`.
    # Returns `0` if `GetMaxTriggerCount` is unlimited.
    GetTriggerCountRemaining<public>()<transacts>:int = external {}

    # Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows).
    SetResetDelay<public>(Time:float):void = external {}

    # Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows).
    GetResetDelay<public>()<transacts>:float = external {}

    # Sets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
    SetTransmitDelay<public>(Time:float):void = external {}

    # Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
    GetTransmitDelay<public>()<transacts>:float = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. It does not fire while disabled. |
| `Reset` | Resets the number of times this device has been activated. |
| `SetMaxTriggerCount` | Sets how many times this device can trigger, from `0` to `20`. `0` means no limit. |
| `GetMaxTriggerCount` | Returns how many times this device can trigger. `0` means no limit. |
| `GetTriggerCountRemaining` | Returns how many more times this device can trigger, or `0` if there is no limit. |
| `SetResetDelay` | Sets the time in seconds before the device can trigger again. |
| `GetResetDelay` | Returns the time in seconds before the device can trigger again. |
| `SetTransmitDelay` | Sets the time in seconds between triggering and informing other devices. |
| `GetTransmitDelay` | Returns the time in seconds between triggering and informing other devices. |
