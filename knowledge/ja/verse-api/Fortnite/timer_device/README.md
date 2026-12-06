# timer_device

> 要約: 経過時間を数えるタイマー。カウントダウンにもストップウォッチにも使える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Provides a way to keep track of the time something has taken, either for scoreboard purposes, or to trigger actions. It can be configured in several ways, either acting as a countdown to an event that is triggered at the end, or as a stopwatch for an action that needs to be completed before a set time runs out.
timer_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SuccessEvent` | `SuccessEvent<public>:listenable(?agent) = external {}` | Signaled when the timer completes or ends with success. Sends the `agent` that activated the timer, if any. |
| `FailureEvent` | `FailureEvent<public>:listenable(?agent) = external {}` | Signaled when the timer completes or ends with failure. Sends the `agent` that activated the timer, if any. |
| `StartUrgencyModeEvent` | `StartUrgencyModeEvent<public>:listenable(?agent) = external {}` | Signaled when the timer enters *Urgency Mode*. Sends the `agent` that activated the timer, if any. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device for `Agent`. |
| [Disable](Disable.md) | Disables this device for `Agent`. While disabled this device will not receive signals. |
| [Reset](Reset.md) | Resets the timer back to its base time and stops it for `Agent`. |
| [ResetForAll](ResetForAll.md) | Resets the timer back to its base time and stops it for all `agent`s. |
| [Start](Start.md) | Starts the timer for `Agent`. |
| [Pause](Pause.md) | Pauses the timer for `Agent`. |
| [Resume](Resume.md) | Resumes the timer for `Agent`. |
| [Complete](Complete.md) | Completes the timer for `Agent`. |
| [StartForAll](StartForAll.md) | Starts the timer for all `agent`s. |
| [PauseForAll](PauseForAll.md) | Pauses the timer for all `agent`s. |
| [ResumeForAll](ResumeForAll.md) | Resumes the timer for all `agent`s. |
| [CompleteForAll](CompleteForAll.md) | Completes the timer for all `agent`s. |
| [Save](Save.md) | Saves this device's data for `Agent`. |
| [Load](Load.md) | Loads this device's saved data for `Agent`. |
| [ClearPersistenceData](ClearPersistenceData.md) | Clears this device's saved data for `Agent`. |
| [ClearPersistenceDataForAll](ClearPersistenceDataForAll.md) | Clears this device's saved data for all `agent`s. |
| [SetActiveDuration](SetActiveDuration.md) | Sets the remaining time (in seconds) on the timer, if active, on `Agent`. |
| [GetActiveDuration](GetActiveDuration.md) | Returns the remaining time (in seconds) on the timer for `Agent`. |
| [SetLapTime](SetLapTime.md) | Sets the lap time indicator for `Agent`. |
| [SetLapTimeForAll](SetLapTimeForAll.md) | Sets the lap time indicator for all `agent`s. |
| [SetMaxDuration](SetMaxDuration.md) | Sets the maximum duration of the timer (in seconds). |
| [GetMaxDuration](GetMaxDuration.md) | Returns the maximum duration of the timer (in seconds). |
| [IsStatePerAgent](IsStatePerAgent.md) | Succeeds if this device is tracking timer state for each individual `agent` independently. Fails if state is being track |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの GetMaxDuration / GetActiveDuration / IsStatePerAgent` → `max=60.000000 active=60.000000 perAgent=false`
