# race_checkpoint_device

> 要約: `race_manager_device` と組み合わせ、プレイヤーが通るべき経路を定義するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used in tandem with `race_manager_device` to define the route players must traverse.
race_checkpoint_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | `CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}` | Signaled when this checkpoint becomes the next checkpoint that `agent`s need to pass for the first time. Sends the first `agent` who is now targeting this check |
| `CheckpointBecomesCurrentEvent` | `CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}` | Signaled when this checkpoint becomes the current checkpoint for `agent`. Sends the `agent` who is now targeting this checkpoint. |
| `CheckpointCompletedEvent` | `CheckpointCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` passes this checkpoint. Sends the `agent` that passed this checkpoint. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [SetAsCurrentCheckpoint](SetAsCurrentCheckpoint.md) | Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this c |
