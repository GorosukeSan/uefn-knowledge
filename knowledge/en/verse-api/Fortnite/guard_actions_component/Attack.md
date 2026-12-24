# guard_actions_component.Attack

> Summary: Attack the target. The target must have been detected.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Attack the target. The target must have been detected.
Attack<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Notes
- The target must be detected beforehand.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Attacks the target.
attack_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # Run it on the first guard that spawns
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            if (Player := GetPlayspace().GetPlayers()[0], PlayerCharacter := Player.GetFortCharacter[], Target := PlayerCharacter.GetEntity[]):
                Result := Actions.Attack(Target)
                if (Result.GetSuccess[]):
                    Print("Attack: succeeded")
                else:
                    Print("Attack: failed")
```
