# trigger_base_device

> Summary: Base class for various specialized trigger devices. See also: * `trigger_device` * `perception_trigger_device` * `attribute_evaluator_device`
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Starts counting the activations again. The remaining count returns to the limit set with `SetMaxTriggerCount` (v44.00). |
| [SetMaxTriggerCount](SetMaxTriggerCount.md) | Sets the maximum amount of times this device can trigger. * `0` can be used to indicate no limit on trigger count. * `Ma |
| [GetMaxTriggerCount](GetMaxTriggerCount.md) | Gets the maximum amount of times this device can trigger. * `0` indicates no limit on trigger count. |
| [GetTriggerCountRemaining](GetTriggerCountRemaining.md) | Returns the number of times that this device can still be triggered before hitting `GetMaxTriggerCount`. Returns `0` if |
| [SetResetDelay](SetResetDelay.md) | Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows). |
| [GetResetDelay](GetResetDelay.md) | Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows). |
| [SetTransmitDelay](SetTransmitDelay.md) | Sets the time (in seconds) which must pass after triggering, before this device informs other external devices that it h |
| [GetTransmitDelay](GetTransmitDelay.md) | Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it h |

## Notes
- The digest comment on `Reset` says it sets `GetTriggerCountRemaining` back to `0`. In v44.00, after a limit of 2 was used up, the remaining count became 2, not `0`, and the device could fire again.
- Because of `<epic_internal>`, it cannot be inherited or used directly from user code.
