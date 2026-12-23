# guard_actions_component.Revive

> 要約: 指定した`Target`を蘇生する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Revive the specified target.
Revive<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 倒れている対象を助け起こす。
revive_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 最初にスポーンした見張りに対して動かす
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            if (Player := GetPlayspace().GetPlayers()[0], PlayerCharacter := Player.GetFortCharacter[], Target := PlayerCharacter.GetEntity[]):
                Result := Actions.Revive(Target)
                if (Result.GetSuccess[]):
                    Print("Revive: 成功")
                else:
                    Print("Revive: 失敗")
```
