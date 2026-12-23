# guard_actions_component.Attack

> 要約: 検知済みの`Target`を攻撃する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Attack the target. The target must have been detected.
Attack<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 注意点
- 対象は事前に検知されている必要がある。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 対象を攻撃する。
attack_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 最初にスポーンした見張りに対して動かす
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            if (Player := GetPlayspace().GetPlayers()[0], PlayerCharacter := Player.GetFortCharacter[], Target := PlayerCharacter.GetEntity[]):
                Result := Actions.Attack(Target)
                if (Result.GetSuccess[]):
                    Print("Attack: 成功")
                else:
                    Print("Attack: 失敗")
```
