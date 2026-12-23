# npc_spawner_device.DespawnAll

> Summary: Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters.
DespawnAll<public>(Instigator:?agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; GetAgents is 0 after DespawnAll): `GetAgents → Spawn → 2 seconds → number of GetAgents and SpawnedEvent → return value of SpawnAt(5m above the device) → DespawnAll(false) → 1 second → GetAgents` → `agents0=0 afterSpawn agents=1 events=1 | spawnAt=0 agents=1 events=1 | despawnAll agents=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

despawnall_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 全員をデスポーンさせる。
        Device.DespawnAll(false)
```
