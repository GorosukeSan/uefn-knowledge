# real_time_clock_device

> 要約: 現実世界の時刻に基づいてゲーム内イベントを発生させるデバイス。指定時間経過（`DurationElapsedEvent`）や目標時刻到達（`TimeReachedEvent`）などのイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to trigger in game events based on real world time.
real_time_clock_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the optional second *Duration* time has been reached.
    DurationElapsedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target time is reached.
    TimeReachedEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is enabled after the target time has been reached.
    EnablingAfterTimeReachedEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is enabled before the target time has been reached.
    EnablingBeforeTimeReachedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DurationElapsedEvent` | `DurationElapsedEvent<public>:listenable(tuple()) = external {}` | Signaled when the optional second *Duration* time has been reached. |
| `TimeReachedEvent` | `TimeReachedEvent<public>:listenable(tuple()) = external {}` | Signaled when the target time is reached. |
| `EnablingAfterTimeReachedEvent` | `EnablingAfterTimeReachedEvent<public>:listenable(tuple()) = external {}` | Signaled when this device is enabled after the target time has been reached. |
| `EnablingBeforeTimeReachedEvent` | `EnablingBeforeTimeReachedEvent<public>:listenable(tuple()) = external {}` | Signaled when this device is enabled before the target time has been reached. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## 実機での挙動
<!-- CHK:BEGIN -->
