# radio_device.Hide

> Summary: Hides this device from the world.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides this device from the world.
Hide<public>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → Play → 0.3 seconds → Stop → Hide → Show → Unregister(P) → UnregisterAll` → `no error`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Enable / Disable of beacon, map_indicator, hud_controller, barrier, radio and signal_remote twice each, and add to / remove from the list called in succession (does a runtime error occur?)` → `all called`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hide_example := class(creative_device):
    @editable
    Device:radio_device = radio_device{}

    OnBegin<override>()<suspends>:void =
        Device.Hide()
```
