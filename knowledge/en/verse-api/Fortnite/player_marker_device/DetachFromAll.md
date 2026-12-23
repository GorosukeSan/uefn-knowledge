# player_marker_device.DetachFromAll

> Summary: Detaches markers from all marked `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Detaches markers from all marked `agent`s.
DetachFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach(P) → 0.3 seconds → Detach(P) → Attach → DetachFromAll → Disable → Enable` → `no error`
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
