# interactable_duration

> 要約: 長押しの秒数（InteractDuration）と同時にインタラクトできる人数の上限（MaxSimultaneousInteractors）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set an interaction duration.
interactable_duration<native><public> := class<concrete>:
    # The number of seconds an agent must spend interacting with the object to successfully complete an interaction.
    # 0.0 or less results in an immediate successful interaction.
    # If set during an interaction, the value given will be used for the next interaction and the remaining duration will be updated subtracting the new given value with the current time elapsed.
    # If the subtraction were zero or less it will immediately conclude.
    var InteractDuration<public>:float = external {}

    # The max number of simultaneous interactors. A value of false is unlimited.  This value represents how many agents may have active interactions.
    # If this changes to a value less than the current number of active interactions, those interactions are not canceled but new interactions will not start.
    var MaxSimultaneousInteractors<public>:?int = external {}

    # Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.Returns the same value when called multiple times within a transaction.
    GetRemainingInteractDurationForAgent<final><native><public>(Agent:agent)<decides><reads>:float

    # Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.
    SetRemainingInteractDurationForAgent<final><native><public>(Agent:agent, RemainingDuration:float)<transacts>:void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `InteractDuration` | `var InteractDuration<public>:float = external {}` | The number of seconds an agent must spend interacting with the object to successfully complete an interaction. 0.0 or less results in an immediate successful in |
| `MaxSimultaneousInteractors` | `var MaxSimultaneousInteractors<public>:?int = external {}` | The max number of simultaneous interactors. A value of false is unlimited.  This value represents how many agents may have active interactions. If this changes |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetRemainingInteractDurationForAgent](GetRemainingInteractDurationForAgent.md) | Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this comp |
| [SetRemainingInteractDurationForAgent](SetRemainingInteractDurationForAgent.md) | Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this compone |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_duration{} の既定値` → `default=(duration=0.000000,maxSimul=none)`

## 仕様
- `interactable_duration{}` で作れる（`<concrete>` で全フィールドに既定がある）。既定は `InteractDuration` = 0.0、`MaxSimultaneousInteractors` = 未設定（UEFN 実機の記録）。
- Verse の `Start[]` は長押しを待たずに成功まで進む（UEFN 実機の記録: 2 秒の設定でも `Start[]` の 0.1 秒後に成功済み）。この設定が効くのは、プレイヤーが実際にインタラクトする場面。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 2 秒の長押しで、同時に 1 人まで
MakeHold():interactable_duration =
    interactable_duration{InteractDuration := 2.0, MaxSimultaneousInteractors := option{1}}

# 設定を後から変える
ShortenHold(D:interactable_duration)<transacts>:void =
    set D.InteractDuration = 0.5
    set D.MaxSimultaneousInteractors = false
```
