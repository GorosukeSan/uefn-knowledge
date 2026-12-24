# race_manager_device

> 要約: `race_checkpoint_device` と組み合わせて、より高度なレースモードを作るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used with the `race_checkpoint_device` to create more advanced racing modes.
race_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the race begins.
    # Sends the `agent` that started the race.
    RaceBeganEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` finishes the race.
    # Sends the `agent` that finished the race.
    RaceCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes their first lap.
    # Sends the `agent` that finished the lap.
    FirstLapCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes a lap.
    # Sends the `agent` that finished the lap.
    LapCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Begins the race.
    Begin<public>():void = external {}

    # Ends the race.
    End<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RaceBeganEvent` | `RaceBeganEvent<public>:listenable(agent) = external {}` | レースが始まったときに通知する。レースを開始した `agent` を送る。 |
| `RaceCompletedEvent` | `RaceCompletedEvent<public>:listenable(agent) = external {}` | `agent` がレースを完走したときに通知する。完走した `agent` を送る。 |
| `FirstLapCompletedEvent` | `FirstLapCompletedEvent<public>:listenable(agent) = external {}` | `agent` が最初の周回を終えたときに通知する。周回を終えた `agent` を送る。 |
| `LapCompletedEvent` | `LapCompletedEvent<public>:listenable(agent) = external {}` | `agent` が周回を終えたときに通知する。周回を終えた `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Begin` | レースを開始する。 |
| `End` | レースを終了する。 |
