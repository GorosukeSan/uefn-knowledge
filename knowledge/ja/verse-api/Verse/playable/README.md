# playable

> 要約: 再生、一時停止、再開、停止ができる物に共通のインターフェースです。v44.10では[timer](../timer/README.md)が実装しています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
`timer`を操作するだけなら、`timer`の型のままで足ります。この型で受けるのは、「一時停止ボタンを押したら全部止める」のように、止める相手が何かを気にしない処理を書くときです。

## 使い方
受け取った物を全部止めて、止めた物だけを再開する例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

pause_menu := class:
    # 止める対象。timer をそのまま入れられる
    Targets:[]playable = array{}

    var Paused:[]playable = array{}

    Open():void =
        Running := for (Target : Targets, Target.IsPlaying?, not Target.IsPaused?):
            Target
        for (Target : Running):
            Target.Pause()
        set Paused += Running

    Close():void =
        for (Target : Paused):
            Target.Resume()
        set Paused = array{}
```

動いていた物だけを配列に入れてから止めています。最初から止まっていた物まで`Resume()`してしまわないためです。`Paused`には足していくので、`Open()`が2回続けて呼ばれても、止めた物を忘れません。

終わりは`StopEvent`で待ちます。届くのは[playable_stop_reason](../playable_stop_reason/README.md)なので、最後まで進んだのか、`Stop()`で止められたのかを分けられます。

## 動きと注意点
`timer`で試した結果です（v44.00）。

| 操作 | 起きること |
| --- | --- |
| 再生中にもう一度`Play()` | 最初からやり直す |
| `Pause()`を2回 | 1回目だけ`PauseEvent`が届く。2回目は何も起きない |
| `Play()`の前の`Resume()`や`Stop()` | 何も起きず、イベントも届かない |
| `Stop()` | 最初の状態に戻り、`StopEvent`に`Explicit`が届く |
| 最後まで進む | `StopEvent`に`Finished`が届く |

一時停止中も`IsPlaying`は`true`のままです。動いているかどうかは、`IsPaused`と合わせて見ます。

`@experimental`なので、公開する島では使えません。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `IsPlaying` | `logic` | 再生中なら`true`。一時停止中も`true` |
| `IsPaused` | `logic` | 一時停止中なら`true` |
| `PlayEvent` | `listenable(tuple())` | 再生していない状態から、再生が始まったときに届く |
| `PauseEvent` | `listenable(tuple())` | 一時停止したときに届く |
| `ResumeEvent` | `listenable(tuple())` | 一時停止から戻ったときに届く |
| `StopEvent` | `listenable(playable_stop_reason)` | 終わったときに、理由と一緒に届く |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Play` | 最初から再生する。再生中なら最初からやり直す |
| `Pause` | 一時停止する |
| `Resume` | 一時停止した所から続ける |
| `Stop` | 止めて、最初の状態に戻す |

## 関連
- [timer](../timer/README.md)
