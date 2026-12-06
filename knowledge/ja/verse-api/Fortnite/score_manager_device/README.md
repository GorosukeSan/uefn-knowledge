# score_manager_device

> 要約: 体験内のトリガーでスコアを操作するデバイス。最大トリガー回数に達したときの `MaxTriggersEvent` や、スコア出力の `ScoreOutputEvent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
score_manager_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxTriggersEvent` | `MaxTriggersEvent<public>:listenable(agent) = external {}` | Signaled when the this device reaches its maximum number of triggers as defined by *Times Can Trigger*. Sends the `agent` who last triggered the device. |
| `ScoreOutputEvent` | `ScoreOutputEvent<public>:listenable(agent) = external {}` | Signaled when the this device awards points to an `agent`. Sends the `agent` who received the points. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets this device to its original state. |
| [Activate](Activate.md) | Grant points to `Agent`. |
| [Increment](Increment.md) | Increments the score quantity to be awarded by the next activation by `1`. |
| [Decrement](Decrement.md) | Decrements the score quantity to be awarded by the next activation by `1`. |
| [SetScoreAward](SetScoreAward.md) | Sets the score to be awarded by the next activation to `Value`. |
| [GetScoreAward](GetScoreAward.md) | Returns the score to be awarded by the next activation. |
| [SetToAgentScore](SetToAgentScore.md) | Sets the score to be awarded by the next activation to `Agent`'s current score. |
| [GetCurrentScore](GetCurrentScore.md) | Returns the current score for `Agent`. |
