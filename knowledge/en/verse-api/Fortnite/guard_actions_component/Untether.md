# guard_actions_component.Untether

> Summary: Untether the NPC.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Untether the NPC.
Untether<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Removes the movement range restriction set by Tether.
untether_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # Run it on the first guard that spawns
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            Actions.Untether()
```
