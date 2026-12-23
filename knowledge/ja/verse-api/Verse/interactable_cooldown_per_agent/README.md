# interactable_cooldown_per_agent

> 要約: agent ごとのクールダウン（Duration 秒）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set a cooldown per agent when interacted.
interactable_cooldown_per_agent<native><public> := class<concrete>:
    @editable
    # The duration in seconds after a successful interaction, before the interacting agent can initiate a subsequent interaction.
    # This is only used if the duration is greater than 0.0. Modifying this does not affect the cooldown remaining for an agent already on cooldown.
    # This property gives other agents time to interact, when there is a limited number of Simultaneous Interactors.
    var Duration<native><public>:float = external {}

    @deprecated {Message := "Use `GetRemainingDurationForAgent` instead."}
    # Deprecated. The cooldown remaining, in seconds, before a particular agent is able to initiate an interaction on this component. Use GetRemainingDurationForAgent instead.
    var<private> RemainingDuration<native><public>:[agent]float = external {}

    # Event which fires when the per agent cooldown expires. Sends the agent which was previously affected by the cooldown.
    ExpiredEvent<native><public>:listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component for an agent, if there is an in progress interaction for that agent, it is canceled.
    SetRemainingDurationForAgent<final><native><public>(Agent:agent, InRemainingDuration:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no cooldown running.
    GetRemainingDurationForAgent<final><native><public>(Agent:agent)<transacts>:float
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The duration in seconds after a successful interaction, before the interacting agent can initiate a subsequent interaction. This is only used if the duration is |
| `RemainingDuration` | `var<private> RemainingDuration<native><public>:[agent]float = external {}` | Deprecated. The cooldown remaining, in seconds, before a particular agent is able to initiate an interaction on this component. Use GetRemainingDurationForAgent |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(agent) = external {}` | Event which fires when the per agent cooldown expires. Sends the agent which was previously affected by the cooldown. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetRemainingDurationForAgent](SetRemainingDurationForAgent.md) | Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component |
| [GetRemainingDurationForAgent](GetRemainingDurationForAgent.md) | Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no co |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_cooldown_per_agent{} の既定値` → `default=(duration=0.000000)`

## 仕様
- 宣言は `class<concrete>`（digest）。`interactable_cooldown_per_agent{}` で作れ、既定は `Duration` = 0.0（UEFN 実機の記録）。`basic_interactable_component` の `CooldownPerAgent` に持たせる。
- 5 秒設定→0 を書けば即解除、インタラクトしていない agent にも設定できる（確認の記録、v43.00 実機: `0 → 5 を設定 → 1 秒後 4 → 0 を設定 → 0`）。
- 4 秒の設定で `Start[]` が成功した直後は約 3.9 秒、1 秒後は約 2.9 秒（UEFN 実機の記録）。時間とともに減る。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 1 人あたり 3 秒のクールダウンを付ける
MakeCooldown():interactable_cooldown_per_agent =
    interactable_cooldown_per_agent{Duration := 3.0}

# agent がクールダウンから戻ったら知らせる
Watch(Cd:interactable_cooldown_per_agent)<suspends>:agent =
    Cd.ExpiredEvent.Await()
```
