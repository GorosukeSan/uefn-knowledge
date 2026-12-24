# playable

> 要約: 再生・一時停止・再開などを持つ抽象的な再生可能オブジェクトを表すインターフェース。`IsPlaying`・`IsPaused` などを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# This interface describes any abstract playable object in Verse that has Play/Pause/Resume/Stop semantics
playable<native><public> := interface:
    # Begin updating from the starting state. Subsequent calls to Play() should restart.
    Play<public>():void

    # Pause updating. Calling Pause() when IsPaused = true should do nothing.
    Pause<public>():void

    # Resume updating. Calling Resume() when IsPaused = false should do nothing.
    Resume<public>():void

    # Pause, and reset to the initial state.
    # Should pass the `Explicit` reason to the `StopEvent`.
    # Should do nothing if `not IsPlaying`.
    Stop<public>():void

    # Indicates whether this playable is currently playing.
    var<protected> IsPlaying<public>:logic = external {}

    # Indicates whether this playable is currently paused.
    var<protected> IsPaused<public>:logic = external {}

    # Internal event used to signal when this playable has begun playing
    SignalablePlayEvent<final><protected>:event(tuple()) = external {}

    # Internal event used to signal when this playable has been paused
    SignalablePauseEvent<final><protected>:event(tuple()) = external {}

    # Internal event used to signal when this playable has been resumed
    SignalableResumeEvent<final><protected>:event(tuple()) = external {}

    # Internal event used to signal when this playable has been stopped
    SignalableStopEvent<final><protected>:event(playable_stop_reason) = external {}

    # Called after the playable transitions from `not IsPlaying` to `IsPlaying`.
    PlayEvent<final><public>:listenable(tuple()) = external {}

    # Called after the playable transitions from `not IsPaused` to `IsPaused`.
    PauseEvent<final><public>:listenable(tuple()) = external {}

    # Called after the playable transitions from `IsPaused` to `not IsPaused`.
    ResumeEvent<final><public>:listenable(tuple()) = external {}

    # Called when updating when the playable has finished or `Stop` has been called.
    # Supplies a reason for stopping, such as "finished" or "stopped explicitly".
    StopEvent<final><public>:listenable(playable_stop_reason) = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `IsPlaying` | `var<protected> IsPlaying<public>:logic = external {}` | この playable が現在再生中かどうかを示す。 |
| `IsPaused` | `var<protected> IsPaused<public>:logic = external {}` | この playable が現在一時停止中かどうかを示す。 |
| `SignalablePlayEvent` | `SignalablePlayEvent<final><protected>:event(tuple()) = external {}` | この playable が再生を始めたことを通知するための内部イベント。 |
| `SignalablePauseEvent` | `SignalablePauseEvent<final><protected>:event(tuple()) = external {}` | この playable が一時停止されたことを通知するための内部イベント。 |
| `SignalableResumeEvent` | `SignalableResumeEvent<final><protected>:event(tuple()) = external {}` | この playable が再開されたことを通知するための内部イベント。 |
| `SignalableStopEvent` | `SignalableStopEvent<final><protected>:event(playable_stop_reason) = external {}` | この playable が停止されたことを通知するための内部イベント。 |
| `PlayEvent` | `PlayEvent<final><public>:listenable(tuple()) = external {}` | playable が `not IsPlaying` から `IsPlaying` に移った後に呼ばれる。 |
| `PauseEvent` | `PauseEvent<final><public>:listenable(tuple()) = external {}` | playable が `not IsPaused` から `IsPaused` に移った後に呼ばれる。 |
| `ResumeEvent` | `ResumeEvent<final><public>:listenable(tuple()) = external {}` | playable が `IsPaused` から `not IsPaused` に移った後に呼ばれる。 |
| `StopEvent` | `StopEvent<final><public>:listenable(playable_stop_reason) = external {}` | 更新中に playable の再生が終わったとき、または `Stop` が呼ばれたときに呼ばれる。「終了した」「明示的に停止された」などの停止理由を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | 最初の状態から更新を始める（再生中に呼ぶと最初からやり直す）。 |
| [Pause](Pause.md) | 更新を一時停止する（一時停止中に呼んでも何もしない）。 |
| [Resume](Resume.md) | 一時停止から更新を再開する（一時停止中でなければ何もしない）。 |
| [Stop](Stop.md) | 一時停止して最初の状態へ戻す（StopEvent に Explicit を送る）。再生中でなければ何もしない。 |

## 注意点
- 実験的（`@experimental`）な機能。
