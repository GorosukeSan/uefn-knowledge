# guard_actions_component.Tether

> Summary: Tether the NPC to a position. 'Radius' is in centimeters.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Tether the NPC to a position.
# 'Radius' is in centimeters.
Tether<native><public>(Location:(/Verse.org/SpatialMath:)vector3, Radius:float):void

# Tether the NPC to an entity.
# 'Radius' is in centimeters.
Tether<native><public>(Target:entity, Radius:float):void
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# Restricts behavior to within a certain range of the given position.
tether_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # Run it on the first guard that spawns
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            Actions.Tether(vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, 1500.0)
```
