# player_movement_settings_device.GetRegisteredAgents

> Summary: Returns the player agents registered to this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the player agents registered to this device.
GetRegisteredAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getregisteredagents_example := class(creative_device):
    @editable
    Device:player_movement_settings_device = player_movement_settings_device{}

    OnBegin<override>()<suspends>:void =
        Registered := Device.GetRegisteredAgents()
        Print("登録済み: {Registered.Length} 人")
```
