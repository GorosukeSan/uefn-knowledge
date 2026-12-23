# npc_spawner_device.Reset

> Summary: Resets the spawn count allowing spawning of a new batch of characters.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the spawn count allowing spawning of a new batch of characters.
(/Fortnite.com/Devices/npc_spawner_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; Spawn while disabled does not add to GetAgents, and it increases after Enable): `Disable → Spawn → 1.5 s → GetAgents → Enable → Reset → Spawn → 1.5 s → GetAgents → DespawnAll` → `disabledSpawn agents=0 | enable+reset+spawn agents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

reset_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # スポーン数をリセットして新しいバッチを出せるようにする。
        Device.Reset()
```
