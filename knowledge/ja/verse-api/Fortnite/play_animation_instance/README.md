# play_animation_instance

> 要約: `play_animation_controller.Play` から作られ、照会や操作ができるアニメーションのインスタンス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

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
| `CompletedEvent` | `CompletedEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation is completed. |
| `InterruptedEvent` | `InterruptedEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation is interrupted. |
| `BlendedInEvent` | `BlendedInEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation has finished to blend out. |
| `BlendingOutEvent` | `BlendingOutEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation is beginning to blend out. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetState](GetState.md) | Returns the state of the animation playback. |
| [Stop](Stop.md) | Stops the animation. |
| [Await](Await.md) | Helper function that waits for the animation to complete or be interrupted. |
| [IsPlaying](IsPlaying.md) | Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
