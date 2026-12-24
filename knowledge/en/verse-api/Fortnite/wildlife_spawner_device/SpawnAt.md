# wildlife_spawner_device.SpawnAt

> Summary: Spawn a creature at the given position. When Rotation is not provided, it will default to the Device`s rotation. Returns the agent spawned or false if the device has reached its maximum spawn count. This function is `<suspends>` because it takes time to load the NPC before it can be returned.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn a creature at the given position. When Rotation is not provided, it will default to the Device`s rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the NPC before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- v44.00: `SpawnAt 3 m in front of the device → return value, position offset and number of events` → `result=agent dist=12.150001 agents=1 spawned+forceSpawnedEvents=1`
<!-- CHK:BEGIN -->

## Notes
- Even when specified as 3 m in front of the device, the position it appeared at was 12.15 away from the specified position.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

spawnat_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # Spawns at the given position. The actual position may be slightly off.
        Position := vector3{Left := 0.0, Up := 0.0, Forward := 300.0}
        Spawned := Device.SpawnAt(Position)
        if (Animal := Spawned?):
            Print("Spawned at the given position")
```
