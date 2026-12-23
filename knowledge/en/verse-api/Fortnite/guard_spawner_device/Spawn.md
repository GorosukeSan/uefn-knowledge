# guard_spawner_device.Spawn

> Summary: Tries to spawn a guard.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Tries to spawn a guard.
Spawn<public>():void = external {}

# Tries to spawn a guard. If *Auto Hire When Spawned* is set to *Triggering Player* the guard will be hired by `Instigator`.
Spawn<public>(Instigator:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to SpawnedEvent and Spawn() → Spawn(P)` → `afterSpawn=1 afterSpawn(P)=2 (spawned) spawnedEvents=2`
<!-- CHK:BEGIN -->

## Notes
- Even when GetSpawnLimit is 1, repeated Spawn calls made GetAgents return 2 or more.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ガードを出す（agent を渡すとその agent が出したことになる）。
spawn_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Spawn()
```
