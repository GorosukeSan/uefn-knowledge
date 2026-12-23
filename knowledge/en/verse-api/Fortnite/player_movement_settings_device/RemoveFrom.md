# player_movement_settings_device.RemoveFrom

> Summary: Removes the movement settings from the provided agent. Fails if the provided agent doesn't have the movement settings applied.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the movement settings from the provided agent.
# Fails if the provided agent doesn't have the movement settings applied.
RemoveFrom<public>(Agent:agent):void = external {}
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

removefrom_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.RemoveFrom(Agent)
```
