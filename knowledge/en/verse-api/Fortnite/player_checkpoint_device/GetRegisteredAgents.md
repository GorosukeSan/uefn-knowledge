# player_checkpoint_device.GetRegisteredAgents

> Summary: Returns an array of agents that are currently registered to this checkpoint.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently registered to this checkpoint.
GetRegisteredAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `IsRegistered and GetRegisteredAgents → Register(P) → the same → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- v44.00: `Register while Disabled → IsRegistered → Enable → Register × 2 → GetRegisteredAgents. Running totals of events` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`
- v44.00: registering the same person twice returns the same agent duplicated. Remove duplicates when counting people.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getregisteredagents_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}

    OnBegin<override>()<suspends>:void =
        Registered := Device.GetRegisteredAgents()
        Print("Registered: {Registered.Length}")
```
