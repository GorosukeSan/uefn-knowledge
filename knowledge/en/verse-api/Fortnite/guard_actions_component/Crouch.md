# guard_actions_component.Crouch

> Summary: Change stance to crouch. Will never complete unless interrupted.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Change stance to crouch. Will never complete unless interrupted.
Crouch<native><public>()<suspends>:result(void, ai_action_error_type)
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# しゃがむ。
crouch_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 最初にスポーンした見張りに対して動かす
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            Result := Actions.Crouch()
            if (Result.GetSuccess[]):
                Print("Crouch: 成功")
            else:
                Print("Crouch: 失敗")
```
