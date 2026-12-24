# play_animation_result

> 要約: アニメーションがどう終わったかです。最後まで再生できたのか、中断されたのかを見分けます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 使い方
[play_animation_controller](../play_animation_controller/README.md)の`PlayAndAwait`と、[play_animation_instance](../play_animation_instance/README.md)の`Await`が返します。次の例は、詠唱の動きが最後まで終わったときだけ、魔法を出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

ChantThenCast(Controller:play_animation_controller, Chant:animation_sequence)<suspends>:void =
    case (Controller.PlayAndAwait(Chant)):
        play_animation_result.Completed =>
            Print("魔法を出す")
        play_animation_result.Interrupted =>
            Print("詠唱が止められた")
        play_animation_result.Error =>
            Print("再生できなかった")
```

## 宣言
```verse
# Result of a PlayAndAwait request.
play_animation_result<native><public> := enum:
    # The animation completed successfully.
    Completed
    # The animation was interrupted whilst playing.
    Interrupted
    # The animation encountered an error during initialization or whilst playing.
    Error
```

## 値
| 値 | 意味 |
| --- | --- |
| `Completed` | 最後まで再生した |
| `Interrupted` | 途中で中断された |
| `Error` | 始めるとき、または再生中にエラーが起きた |

## 関連
- [play_animation_controller](../play_animation_controller/README.md)
- [play_animation_state](../play_animation_state/README.md)
