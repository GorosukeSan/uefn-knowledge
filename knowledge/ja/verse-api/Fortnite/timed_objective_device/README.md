# timed_objective_device

> 要約: プレイヤーがタイマーを開始・停止して目標を進める（攻撃/防衛の爆弾など）ゲームモードを構成するデバイス。開始・終了・一時停止・再開・再スタート・完了のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Configures game modes where players can start or stop timers to advance gameplay objectives, such as Attack/Defend Bomb objectives.
timed_objective_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the objective begins.
    # Sends the `agent` that started the timer.
    BeganEvent<public>:listenable(agent) = external {}

    # Signaled when the objective ends.
    # Sends the `agent` that stopped the timer.
    EndedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is paused.
    # Sends the `agent` that paused the timer.
    PausedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is resumed.
    # Sends the `agent` that resumed the timer.
    ResumedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is restarted.
    # Sends the `agent` that restarted the timer.
    RestartedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is completed.
    # Sends the `agent` that started the timer or completed the timer by calling `Complete`.
    CompletedEvent<public>:listenable(agent) = external {}

    # Enables the objective for `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Disables the objective for `Agent`.
    Disable<public>(Agent:agent):void = external {}

    # Makes this device visible.
    Show<public>():void = external {}

    # Makes this device invisible.
    Hide<public>():void = external {}

    # Starts the objective with `Agent` acting as the user the interacted this device.
    Begin<public>(Agent:agent):void = external {}

    # Ends the objective with `Agent` acting as the user the interacted this device.
    End<public>(Agent:agent):void = external {}

    # Pauses the objective with `Agent` acting as the user the interacted this device.
    Pause<public>(Agent:agent):void = external {}

    # Resumes the objective with `Agent` acting as the user the interacted this device.
    Resume<public>(Agent:agent):void = external {}

    # Restarts the objective with `Agent` acting as the user the interacted this device.
    Restart<public>(Agent:agent):void = external {}

    # Completes the objective with `Agent` acting as the user the interacted this device.
    Complete<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeganEvent` | `BeganEvent<public>:listenable(agent) = external {}` | 目標が始まったときに通知する。タイマーを開始した `agent` を送る。 |
| `EndedEvent` | `EndedEvent<public>:listenable(agent) = external {}` | 目標が終わったときに通知する。タイマーを停止した `agent` を送る。 |
| `PausedEvent` | `PausedEvent<public>:listenable(agent) = external {}` | 目標が一時停止されたときに通知する。タイマーを一時停止した `agent` を送る。 |
| `ResumedEvent` | `ResumedEvent<public>:listenable(agent) = external {}` | 目標が再開されたときに通知する。タイマーを再開した `agent` を送る。 |
| `RestartedEvent` | `RestartedEvent<public>:listenable(agent) = external {}` | 目標がやり直されたときに通知する。タイマーをやり直した `agent` を送る。 |
| `CompletedEvent` | `CompletedEvent<public>:listenable(agent) = external {}` | 目標が完了したときに通知する。タイマーを開始した、または `Complete` を呼んで完了させた `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | `Agent` に対して目標を有効にする。 |
| [Disable](Disable.md) | `Agent` に対して目標を無効にする。 |
| [Show](Show.md) | このデバイスを表示する。 |
| [Hide](Hide.md) | このデバイスを非表示にする。 |
| [Begin](Begin.md) | `Agent` をこのデバイスと操作したユーザーとして、目標を開始する。 |
| [End](End.md) | `Agent` をこのデバイスと操作したユーザーとして、目標を終了する。 |
| [Pause](Pause.md) | `Agent` をこのデバイスと操作したユーザーとして、目標を一時停止する。 |
| [Resume](Resume.md) | `Agent` をこのデバイスと操作したユーザーとして、一時停止した目標を再開する。 |
| [Restart](Restart.md) | `Agent` をこのデバイスと操作したユーザーとして、目標を再開始（リスタート）する。 |
| [Complete](Complete.md) | `Agent` をこのデバイスと操作したユーザーとして、目標を完了する。 |
