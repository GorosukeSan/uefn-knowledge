# trigger_base_device.GetResetDelay

> Summary: Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the time (in seconds) before the device can be triggered again (if `MaxTrigger` count allows).
GetResetDelay<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of GetResetDelay / GetTransmitDelay → SetTransmitDelay(0.5) → read back → number of events 0.2 and 0.8 seconds after Trigger → restore to 0` → `resetDefault=0.000000 transmitDefault=0.000000 set0.5=0.500000 eventsAt0.2=0 eventsAt0.8=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getresetdelay_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("再発動までの待ち {Device.GetResetDelay()} 秒")
```
