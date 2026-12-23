# radio_device.UnregisterAll

> Summary: Removes all previously registered agents as targets for the Radio to play audio from
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes all previously registered agents as targets for the Radio to play audio from
UnregisterAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Register(P) → Play → 0.3 seconds → Stop → Hide → Show → Unregister(P) → UnregisterAll` → `no error`
<!-- CHK:BEGIN -->
- v44.00: `Enable / Disable of beacon, map_indicator, hud_controller, barrier, radio and signal_remote twice each, and add to / remove from the list called in succession (does a runtime error occur?)` → `all called`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

unregisterall_example := class(creative_device):
    @editable
    Device:radio_device = radio_device{}

    OnBegin<override>()<suspends>:void =
        Device.UnregisterAll()
```
