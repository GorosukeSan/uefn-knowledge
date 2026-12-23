# guard_actions_component.PlayRandomEmote

> 要約: キャラクターのエモート集からランダムに1つ再生する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Play a random emote from the character emotes bank.
PlayRandomEmote<native><public>()<suspends>:result(void, ai_action_error_type)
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

# ランダムなエモートを踊る。
playrandomemote_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 最初にスポーンした見張りに対して動かす
        Guard := Spawner.SpawnedEvent.Await()
        if (Character := Guard.GetFortCharacter[], Entity := Character.GetEntity[], Actions := Entity.GetComponent[guard_actions_component]):
            Result := Actions.PlayRandomEmote()
            if (Result.GetSuccess[]):
                Print("PlayRandomEmote: 成功")
            else:
                Print("PlayRandomEmote: 失敗")
```
