# creature_spawner_device.SpawnAt

> Summary: Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation. Returns the agent spawned or false if the device has reached its maximum spawn count. This function is `<suspends>` because it takes time to load the creature before it can be returned.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the creature before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

spawnat_example := class(creative_device):
    @editable
    Target:creature_spawner_device = creature_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.SpawnAt(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
        if (Found := Maybe?):
            Print("SpawnAt: agent が取れた")
        else:
            Print("SpawnAt: 該当なし")
```
