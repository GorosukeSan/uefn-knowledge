# guard_spawner_device.GetAgents

> Summary: Get all agents created by this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Get all agents created by this device.
GetAgents<public>()<transacts>:[]agent = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Number of GetAgents after each of Despawn → Spawn → Despawn` → `before=0 afterSpawn=1 afterDespawn=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the list of guards spawned by this device.
getagents_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetAgents()
        Print("GetAgents: {Agents.Length} agents")
```
