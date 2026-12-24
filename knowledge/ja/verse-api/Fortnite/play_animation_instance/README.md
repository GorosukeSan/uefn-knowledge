# play_animation_instance

> 要約: 再生中のアニメーション1回分です。止める、終わりを待つ、今どの段階かを調べる、に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 使い方
[play_animation_controller](../play_animation_controller/README.md)の`Play`が返します。次の例は、インタラクトが終わるまで作業の動きを続けて、終わったら止めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

WorkUntil(Controller:play_animation_controller, WorkLoop:animation_sequence, DoneEvent:awaitable(tuple()))<suspends>:void =
    Instance := Controller.Play(WorkLoop, ?PlayCount := 1000.0)
    defer:
        Instance.Stop()
    race:
        DoneEvent.Await()
        # ほかのアニメに割り込まれたときも抜ける
        Instance.Await()
```

止めるときは、`Play`が返した値の`Stop()`を呼びます。`play_animation_controller`のほうには止める関数が無いので、途中で止めたいときは変数に入れておきます。

## 動きと注意点
- `IsPlaying[]`は、なじませている間（`BlendingIn`と`BlendingOut`）も成功します。
- 一時停止はありません（v44.10）。姿勢を止めて見せたいときは、`?PlayRate`をとても小さくして再生します。
- 次の動きを重ねるタイミングを取るなら、`CompletedEvent`より`BlendingOutEvent`のほうが早く届きます。元の姿勢へ戻り始めるときの合図です。
- `BlendedInEvent`は、なじませ終わって、アニメーションだけの姿勢になったときに届きます。

## 宣言
```verse
# An animation instance created from play_animation_controller.Play that can be queried and manipulated.
play_animation_instance<native><public> := class<epic_internal>:
    # Returns the state of the animation playback.
    GetState<native><public>()<transacts>:play_animation_state

    # Stops the animation.
    Stop<native><public>():void

    # Event triggered when the animation is completed.
    CompletedEvent<native><public>:listenable(tuple()) = external {}

    # Event triggered when the animation is interrupted.
    InterruptedEvent<native><public>:listenable(tuple()) = external {}

    # Event triggered when the animation has finished to blend out.
    BlendedInEvent<native><public>:listenable(tuple()) = external {}

    # Event triggered when the animation is beginning to blend out.
    BlendingOutEvent<native><public>:listenable(tuple()) = external {}

    # Helper function that waits for the animation to complete or be interrupted.
    Await<public>()<suspends>:play_animation_result = external {}

    # Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
    IsPlaying<public>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CompletedEvent` | `listenable(tuple())` | 最後まで再生した |
| `InterruptedEvent` | `listenable(tuple())` | 途中で中断された |
| `BlendedInEvent` | `listenable(tuple())` | なじませ終わった |
| `BlendingOutEvent` | `listenable(tuple())` | 元の姿勢へ戻り始めた |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Stop` | 止める |
| `Await` | 終わるか中断されるまで待って、終わり方を返す |
| `IsPlaying` | 再生中なら成功する |
| `GetState` | 今の段階を返す |

## 関連
- [play_animation_controller](../play_animation_controller/README.md)
- [play_animation_state](../play_animation_state/README.md)
- [play_animation_result](../play_animation_result/README.md)
