# interactable_duration

> 要約: 長押しの秒数（InteractDuration）と同時にインタラクトできる人数の上限（MaxSimultaneousInteractors）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set an interaction duration.
interactable_duration<native><public> := class<concrete>:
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
