# player_movement_settings_device.RemoveFromAll

> Summary: Removes the movement settings from all the active agents.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the movement settings from all the active agents.
RemoveFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `GetRegisteredAgents, IsEnabled, GetPriority → AddTo(P) → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `priority=0.000000 start reg=1 enabled=1 | addTo reg=1 enabled=1 | removeFrom reg=0 enabled=1 | addToAll reg=1 enabled=1 | removeFromAll reg=0 enabled=1 | disable reg=0 enabled=0 | enable reg=0 enabled=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removefromall_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}

    OnBegin<override>()<suspends>:void =
        Device.RemoveFromAll()
```
