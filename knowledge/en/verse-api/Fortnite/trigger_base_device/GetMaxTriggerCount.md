# trigger_base_device.GetMaxTriggerCount

> Summary: Gets the maximum amount of times this device can trigger. * `0` indicates no limit on trigger count.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the maximum amount of times this device can trigger.
# * `0` indicates no limit on trigger count.
GetMaxTriggerCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back and the number of events that stopped at the limit): `SetMaxTriggerCount(2) → Trigger ×3 (count the activations) → Reset → remaining → back to 0` → `max0=0 remain0=0 | max2=2 remain=2 | after1=1 | after3=0 events=2 | afterReset=2 eventsAfterResetTrigger=3`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmaxtriggercount_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("最大回数 {Device.GetMaxTriggerCount()}（0 は無制限）")
```
