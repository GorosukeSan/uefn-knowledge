# race_manager_device

> 要約: `race_checkpoint_device` と組み合わせて、より高度なレースモードを作るデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| `RaceBeganEvent` | `RaceBeganEvent<public>:listenable(agent) = external {}` | Signaled when the race begins. Sends the `agent` that started the race. |
| `RaceCompletedEvent` | `RaceCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` finishes the race. Sends the `agent` that finished the race. |
| `FirstLapCompletedEvent` | `FirstLapCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` completes their first lap. Sends the `agent` that finished the lap. |
| `LapCompletedEvent` | `LapCompletedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` completes a lap. Sends the `agent` that finished the lap. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Begin](Begin.md) | Begins the race. |
| [End](End.md) | Ends the race. |

## 実機での挙動
<!-- CHK:BEGIN -->
