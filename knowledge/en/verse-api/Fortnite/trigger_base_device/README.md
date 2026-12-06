# trigger_base_device

> Summary: Base class for various specialized trigger devices. See also: * `trigger_device` * `perception_trigger_device` * `attribute_evaluator_device`
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for various specialized trigger devices. See also: * `trigger_device` * `perception_trigger_device` * `attribute_evaluator_device`
trigger_base_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0` |
| [SetMaxTriggerCount](SetMaxTriggerCount.md) | Sets the maximum amount of times this device can trigger. * `0` can be used to indicate no limit on trigger count. * `Ma |
| [GetMaxTriggerCount](GetMaxTriggerCount.md) | Gets the maximum amount of times this device can trigger. * `0` indicates no limit on trigger count. |
| [GetTriggerCountRemaining](GetTriggerCountRemaining.md) | Returns the number of times that this device can still be triggered before hitting `GetMaxTriggerCount`. Returns `0` if |
| [SetResetDelay](SetResetDelay.md) | Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows). |
| [GetResetDelay](GetResetDelay.md) | Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows). |
| [SetTransmitDelay](SetTransmitDelay.md) | Sets the time (in seconds) which must pass after triggering, before this device informs other external devices that it h |
| [GetTransmitDelay](GetTransmitDelay.md) | Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it h |

## Notes
- Because of `<epic_internal>`, it cannot be inherited or used directly from user code.
