# trigger_base_device.GetTransmitDelay

> Summary: Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
GetTransmitDelay<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back, and events arrive late): `Defaults of GetResetDelay / GetTransmitDelay → SetTransmitDelay(0.5) → read back → number of events 0.2 and 0.8 seconds after Trigger → restore to 0` → `resetDefault=0.000000 transmitDefault=0.000000 set0.5=0.500000 eventsAt0.2=0 eventsAt0.8=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettransmitdelay_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("通知までの待ち {Device.GetTransmitDelay()} 秒")
```
