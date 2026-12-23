# npc_spawner_device.SpawnAt

> Summary: Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation. Returns the agent spawned or false if the device has reached its maximum spawn count. This function is `<suspends>` because it takes time to load the NPC before it can be returned.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the NPC before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAgents → Spawn → 2 seconds → number of GetAgents and SpawnedEvent → return value of SpawnAt(5m above the device) → DespawnAll(false) → 1 second → GetAgents` → `agents0=0 afterSpawn agents=1 events=1 | spawnAt=0 agents=1 events=1 | despawnAll agents=0`
- Partially verified (v44.00, in the editor): on a default AI spawner (1 at a time), SpawnAt with 1 already spawned by Spawn returned false and the count did not increase. Whether this is because the limit was reached is not verified
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

spawnat_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Position := vector3{Left := 0.0, Up := 100.0, Forward := 300.0}
        Spawned := Device.SpawnAt(Position)
        if (Npc := Spawned?):
            Print("NPC をスポーンした")
        else:
            Print("最大スポーン数に達している")
```
