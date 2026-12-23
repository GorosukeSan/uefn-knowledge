# trigger_base_device.SetTransmitDelay

> Summary: Sets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the time (in seconds) which must pass after triggering, before this device informs other external devices that it has been triggered.
SetTransmitDelay<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back, and events arrive late): `Defaults of GetResetDelay / GetTransmitDelay → SetTransmitDelay(0.5) → read back → number of events 0.2 and 0.8 seconds after Trigger → restore to 0` → `resetDefault=0.000000 transmitDefault=0.000000 set0.5=0.500000 eventsAt0.2=0 eventsAt0.8=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

settransmitdelay_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetTransmitDelay(0.5)
```
