# animation_controller

> 要約: 小道具を、決めたとおりに動かします。往復する床、回る障害物、開く門などを、毎フレームの処理を書かずに作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 使い方
小道具の[GetAnimationController](../creative_prop/GetAnimationController.md)で取り出します。動きを[keyframe_delta](../keyframe_delta/README.md)の配列で渡して、`Play()`で始めます。

次の例は、門を3秒かけて上げて、上がりきったら知らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

OpenGate(Gate:creative_prop)<suspends>:void =
    Lift := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := 400.0}}
        Time := 3.0
        Interpolation := InterpolationTypes.EaseInOut
    if (Controller := Gate.GetAnimationController[]):
        Controller.SetAnimation(array{Lift}, ?Mode := animation_mode.OneShot)
        Controller.Play()
        Result := Controller.AwaitNextKeyframe()
        if (Result = await_next_keyframe_result.KeyframeReached):
            Print("門が開いた")
```

`SetAnimation`だけでは動きません。動きを入れた時点では止まっていて、`Play()`を呼ぶと動き出します。

## 動きと注意点
### 一時停止と停止
`Pause()`で止めたあと`Play()`を呼ぶと、止まった所から続きます。

`Stop()`は、小道具を止めるためだけに使います。digestの説明には最初の位置へ戻すとありますが、v44.00で動いている途中に呼ぶと、その場で止まったままでした。元の場所へ戻したいなら、始める前に`GetGlobalTransform()`で位置を覚えておき、`Stop()`のあとに`TeleportTo[]`で戻します。

### 動いている間に別の方法で動かさない
動いている小道具を`TeleportTo[]`で動かすと、`AwaitNextKeyframe()`が5秒待っても返りませんでした（v44.00）。先に`Stop()`で止めてから動かします。

### イベント
- `KeyframeReachedEvent`は、着いたキーフレームの番号と、逆向きに動いているかを渡します。番号は1から始まります。往復（`PingPong`）で最初の位置へ戻ったときだけ0です。
- `MovementCompleteEvent`が届くのは、1回だけの再生（`OneShot`）のときです。繰り返しの動きでは`KeyframeReachedEvent`を使います。

### 動かせない小道具
建物に付いた壁、宝箱、ラマなどは動かせません。UEFNで「Register with Structural Grid」を有効にした小道具も、状態が`InvalidObject`になります。

## 宣言
```verse
# Used to move and animate the position of `creative_prop` objects.
# * See `creative_prop.GetAnimationController` for information on acquiring an instance of an
# `animation_controller` for a given `creative_prop`.
# * See `SetAnimation` for details on authoring movement and animations.
animation_controller<native><public> := class<epic_internal>:
    # Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
    AwaitNextKeyframe<native><public>()<suspends>:await_next_keyframe_result

    # Starts or resumes playback of the animation.
    Play<public>():void = external {}

    # Pauses the animation if it is already playing.
    Pause<public>():void = external {}

    # Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is valid while the animation is in the `Playing` or `Paused` states.
    Stop<public>():void = external {}

    # Returns the current state of this `animation_controller`.
    GetState<native><public>()<transacts>:animation_controller_state

    # Succeeds if this `animation_controller`s target is still valid (i.e., the target has not been disposed of either via `Dispose` or through any external system.)
    IsValid<native><public>()<transacts><decides>:void

    # Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See notes in `keyframe_delta` and `animation_mode` for more details on controlling the animations.
    SetAnimation<public>(Keyframes:[]keyframe_delta, ?Mode:animation_mode):void = external {}

    # Signaled each time a keyframe is reached. Callback(KeyframeIndex:int, InReverse:logic). Note that the KeyframeIndex in the callback is generally in [1, NumDeltaKeyframes] except that in a PingPong animation the final keyframe played in reverse is identified as index 0. This is because SetAnimation takes *delta* keyframes whereas this event notifies the listener that a specific keyframe has been reached.
    KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}

    # Signaled when the entire animation is complete. This will only fire for `OneShot` animations.
    MovementCompleteEvent<native><public>:listenable(tuple()) = external {}

    # Signaled when the state has changed. Use `GetState` to get the new state.
    StateChangedEvent<native><public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `KeyframeReachedEvent` | `listenable(tuple(int, logic))` | キーフレームに着いた（番号、逆向きか） |
| `MovementCompleteEvent` | `listenable(tuple())` | 1回だけの再生が終わった |
| `StateChangedEvent` | `listenable(tuple())` | 状態が変わった |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetAnimation` | 動きと繰り返し方を入れる |
| `Play` | 始める、または続きから動かす |
| `Pause` | 一時停止する |
| `Stop` | 止める。元の位置へは自分で戻す |
| `AwaitNextKeyframe` | 次のキーフレームに着くまで待つ。動いていなければすぐ返る |
| `GetState` | 今の状態を返す |
| `IsValid` | 動かす小道具がまだあれば成功する |

## 関連
- [keyframe_delta](../keyframe_delta/README.md)
- [animation_mode](../animation_mode/README.md)
- [InterpolationTypes](../InterpolationTypes/README.md)
- [出現・消滅・浮遊の動きの演出](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)
