# player_marker_device.DetachFromAll

> Summary: Detaches markers from all marked `agent`s.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Detaches markers from all marked `agent`s.
DetachFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Attach(P) → 0.3 seconds → Detach(P) → Attach → DetachFromAll → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

detachfromall_example := class(creative_device):
    @editable
    Device:player_marker_device = player_marker_device{}

    OnBegin<override>()<suspends>:void =
        Device.DetachFromAll()
```
