# player_counter_device.GetCountedAgents

> Summary: Returns an array of agents that are currently counted by the device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently counted by the device.
GetCountedAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Register(P) → GetCountedAgents` → `length=1 firstIsPlayer=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcountedagents_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Counted := Device.GetCountedAgents()
        Print("Players in the count: {Counted.Length}")
```
