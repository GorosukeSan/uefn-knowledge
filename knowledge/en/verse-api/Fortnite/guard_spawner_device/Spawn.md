# guard_spawner_device.Spawn

> Summary: Tries to spawn a guard.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
- v44.00: `Subscribe to SpawnedEvent and Spawn() → Spawn(P)` → `afterSpawn=1 afterSpawn(P)=2 (spawned) spawnedEvents=2`
<!-- CHK:BEGIN -->

## Notes
- Even when GetSpawnLimit is 1, repeated Spawn calls made GetAgents return 2 or more.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Spawns guards (if you pass an agent, it counts as spawned by that agent).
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
