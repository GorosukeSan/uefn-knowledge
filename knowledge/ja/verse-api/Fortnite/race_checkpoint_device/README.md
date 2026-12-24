# race_checkpoint_device

> 要約: `race_manager_device` と組み合わせ、プレイヤーが通るべき経路を定義するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used in tandem with `race_manager_device` to define the route players must traverse.
race_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this checkpoint becomes the next checkpoint that `agent`s need to pass for the first time.
    # Sends the first `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}

    # Signaled when this checkpoint becomes the current checkpoint for `agent`.
    # Sends the `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` passes this checkpoint.
    # Sends the `agent` that passed this checkpoint.
    CheckpointCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this checkpoint.
    SetAsCurrentCheckpoint<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | `CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}` | このチェックポイントが、`agent` が次に通過すべきチェックポイントに初めてなったときに通知する。このチェックポイントを目指すようになった最初の `agent` を送る。 |
| `CheckpointBecomesCurrentEvent` | `CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}` | このチェックポイントが `agent` の現在のチェックポイントになったときに通知する。このチェックポイントを目指すようになった `agent` を送る。 |
| `CheckpointCompletedEvent` | `CheckpointCompletedEvent<public>:listenable(agent) = external {}` | `agent` がこのチェックポイントを通過したときに通知する。通過した `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `SetAsCurrentCheckpoint` | このチェックポイントを `Agent` の現在のチェックポイントに設定する。`Agent` がまだこのチェックポイントを通過していない場合にのみ機能する。 |
