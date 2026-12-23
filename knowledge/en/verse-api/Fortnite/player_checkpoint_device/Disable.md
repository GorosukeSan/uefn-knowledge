# player_checkpoint_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsRegistered and GetRegisteredAgents → Register(P) → the same → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsRegistered and GetRegisteredAgents): `Register while Disabled → IsRegistered → Enable → Register × 2 → GetRegisteredAgents. Running totals of events` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
