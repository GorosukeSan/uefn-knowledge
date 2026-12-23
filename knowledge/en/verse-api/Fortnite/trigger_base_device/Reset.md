# trigger_base_device.Reset

> Summary: Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
(/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; the remaining count after Reset and the event firing on a later Trigger): `SetMaxTriggerCount(2) → Trigger ×3 (count the activations) → Reset → remaining → back to 0` → `max0=0 remain0=0 | max2=2 remain=2 | after1=1 | after3=0 events=2 | afterReset=2 eventsAfterResetTrigger=3`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        # 作動した回数をリセットする。
        Device.Reset()
```
