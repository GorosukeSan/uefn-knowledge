# vehicle_mod_box_spawner_device.GetRespawnTimerLength

> Summary: Returns the total length of the respawn timer in seconds, regardless of the timer's current state.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total length of the respawn timer in seconds, regardless of the timer's current state.
GetRespawnTimerLength<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetRespawnTimerLength as placed` → `30.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getrespawntimerlength_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("出直すまで {Device.GetRespawnTimerLength()} 秒")
```
