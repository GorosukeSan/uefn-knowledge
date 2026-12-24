# vehicle_mod_box_spawner_device.GetCurrentIndex

> Summary: Returns the current index `int` in the device's list of mod boxes. This value is set whenever the device spawns a new mod box. * The device's list starts with `0` for Custom List Mod 1. * If *Possible Mods* is not set to `Custom List` or the device has never spawned a mod box, `int` will be `-1`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current index `int` in the device's list of mod boxes. This value is set whenever the device spawns a new mod box.
# * The device's list starts with `0` for Custom List Mod 1.
# * If *Possible Mods* is not set to `Custom List` or the device has never spawned a mod box, `int` will be `-1`.
GetCurrentIndex<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetCurrentIndex` → `index=-1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcurrentindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("Current MOD number {Device.GetCurrentIndex()}")
```
