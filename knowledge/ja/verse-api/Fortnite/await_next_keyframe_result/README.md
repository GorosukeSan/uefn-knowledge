# await_next_keyframe_result

> 要約: [animation_controller](../animation_controller/README.md)の`AwaitNextKeyframe()`が、どうして返ってきたかを表します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 使い方
次の例は、小道具が次の地点に着くたびに数を数え、動きが終わったら抜けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }

CountStops(Controller:animation_controller)<suspends>:int =
    var Stops:int = 0
    loop:
        Result := Controller.AwaitNextKeyframe()
        if (Result = await_next_keyframe_result.KeyframeReached):
            set Stops += 1
        else:
            break
    Stops
```

`KeyframeReached`だけを見て繰り返すのが大事です。動いていないときは待たずに`NotPlaying`が返るので、結果を見ずに`loop`で回すと、止まった瞬間から休みなく回り続けます。

## 動きと注意点
`AnimationAborted`が必ず返るとは限りません。動いている小道具を`TeleportTo[]`で移したときは、5秒待っても何も返りませんでした（v44.00）。別の方法で動かす前に`Stop()`で止め、待ち続けると困る処理では`race`で時間の上限を付けます。

## 宣言
```verse
# Results for `animation_controller.AwaitNextKeyframe` function.
await_next_keyframe_result<native><public> := enum:
    # The next keyframe has been reached successfully.
    KeyframeReached
    # No animation is currently playing and this function call has returned immediately.
    NotPlaying
    # The animation was canceled either due to the object being destroyed, becoming invalid, or because it was moved via some other API.
    AnimationAborted
```

## 値
| 値 | 意味 |
| --- | --- |
| `KeyframeReached` | 次のキーフレームに着いた |
| `NotPlaying` | 動いていないので、すぐに返った |
| `AnimationAborted` | 小道具が消えた、別の方法で動かされたなどで、取りやめになった |

## 関連
- [animation_controller](../animation_controller/README.md)
