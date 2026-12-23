# guard_actions_component.MoveInRangeToAttack

> Summary: Move in range to attack the current target.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Move in range to attack the current target.
MoveInRangeToAttack<native><public>()<suspends>:result(void, ai_action_error_type)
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

# 攻撃できる距離まで近づく。
moveinrangetoattack_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 最初にスポーンした見張りに対して動かす
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            Result := Actions.MoveInRangeToAttack()
            if (Result.GetSuccess[]):
                Print("MoveInRangeToAttack: 成功")
            else:
                Print("MoveInRangeToAttack: 失敗")
```
