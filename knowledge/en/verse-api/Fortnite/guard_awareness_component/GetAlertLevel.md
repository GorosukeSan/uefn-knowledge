# guard_awareness_component.GetAlertLevel

> Summary: Get the current alert level for a specific target.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Get the current alert level for a specific target.
GetAlertLevel<native><public>(Target:entity)<reads>:guard_alert_level
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 対象に対する警戒度を返す。
getalertlevel_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 最初にスポーンした見張りに対して動かす
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_awareness_component]):
            if (Player := GetPlayspace().GetPlayers()[0], PlayerCharacter := Player.GetFortCharacter[], Target := PlayerCharacter.GetEntity[]):
                Level := Actions.GetAlertLevel(Target)
                Print("警戒度を取得した")
```
