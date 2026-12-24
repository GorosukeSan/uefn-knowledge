# guard_spawner_device.SpawnAt

> Summary: Spawn a guard at the given position. When Rotation is not provided, it will default to the Device`s rotation. Returns the agent spawned or false if the device has reached its maximum spawn count. This function is `<suspends>` because it takes time to load the NPC before it can be returned.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn a guard at the given position. When Rotation is not provided, it will default to the Device`s rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the NPC before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- v44.00: `SpawnAt 3m in front of the device → return value and number of GetAgents` → `result=agent agents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Spawns a guard at the given position (and rotation) and returns its agent.
spawnat_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.SpawnAt(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
        if (Found := Maybe?):
            Print("SpawnAt: got an agent")
        else:
            Print("SpawnAt: none")
```
