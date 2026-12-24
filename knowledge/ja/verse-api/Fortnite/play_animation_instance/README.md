# play_animation_instance

> 要約: `play_animation_controller.Play` から作られ、照会や操作ができるアニメーションのインスタンス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CompletedEvent` | `CompletedEvent<native><public>:listenable(tuple()) = external {}` | アニメーションが完了したときに発生するイベント。 |
| `InterruptedEvent` | `InterruptedEvent<native><public>:listenable(tuple()) = external {}` | アニメーションが中断されたときに発生するイベント。 |
| `BlendedInEvent` | `BlendedInEvent<native><public>:listenable(tuple()) = external {}` | アニメーションがブレンドアウトし終えたときに発生するイベント。 |
| `BlendingOutEvent` | `BlendingOutEvent<native><public>:listenable(tuple()) = external {}` | アニメーションがブレンドアウトを始めたときに発生するイベント。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetState](GetState.md) | アニメーション再生の状態`play_animation_state`を返す。 |
| [Stop](Stop.md) | アニメーションを停止する。 |
| [Await](Await.md) | アニメーションが完了または中断されるまで待機し、`play_animation_result`を返す（`<suspends>`）。 |
| [IsPlaying](IsPlaying.md) | 状態が再生中・ブレンドイン中・ブレンドアウト中のいずれかなら成功する（`<decides>`）。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
