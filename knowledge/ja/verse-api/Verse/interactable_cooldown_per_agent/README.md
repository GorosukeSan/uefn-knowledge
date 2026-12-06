# interactable_cooldown_per_agent

> 要約: agent ごとのクールダウン（Duration 秒）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set a cooldown per agent when interacted.
interactable_cooldown_per_agent<native><public> := class<concrete>:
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
