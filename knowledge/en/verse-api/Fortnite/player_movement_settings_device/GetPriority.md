# player_movement_settings_device.GetPriority

> Summary: Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
GetPriority<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `GetRegisteredAgents, IsEnabled, GetPriority → AddTo(P) → RemoveFrom(P) → AddToAll → RemoveFromAll → Disable → Enable` → `priority=0.000000 start reg=1 enabled=1 | addTo reg=1 enabled=1 | removeFrom reg=0 enabled=1 | addToAll reg=1 enabled=1 | removeFromAll reg=0 enabled=1 | disable reg=0 enabled=0 | enable reg=0 enabled=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getpriority_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}

    OnBegin<override>()<suspends>:void =
        Print("優先度 {Device.GetPriority()}")
```
