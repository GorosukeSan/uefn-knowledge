# guard_spawner_device.Despawn

> Summary: Despawns guards.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawns guards.
Despawn<public>():void = external {}

# Despawns guards. `Instigator` will be considered as the eliminator of those guards.
Despawn<public>(Instigator:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Number of GetAgents after each of Spawn → Despawn() → Spawn → Despawn(P)` → `spawned=1 despawn()=0 spawned=1 despawn(P)=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Removes the spawned guards (if you pass an agent, it counts as removed by that agent).
despawn_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Despawn()
```
