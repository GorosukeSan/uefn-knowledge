# animation_controller

> 要約: `creative_prop` の位置を動かしたりアニメーションさせたりするためのクラス。`creative_prop.GetAnimationController` で取得し、`SetAnimation` で動きを組み立てる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `KeyframeReachedEvent` | `KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}` | Signaled each time a keyframe is reached. Callback(KeyframeIndex:int, InReverse:logic). Note that the KeyframeIndex in the callback is generally in [1, NumDelta |
| `MovementCompleteEvent` | `MovementCompleteEvent<native><public>:listenable(tuple()) = external {}` | Signaled when the entire animation is complete. This will only fire for `OneShot` animations. |
| `StateChangedEvent` | `StateChangedEvent<native><public>:listenable(tuple()) = external {}` | Signaled when the state has changed. Use `GetState` to get the new state. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AwaitNextKeyframe](AwaitNextKeyframe.md) | Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted |
| [Play](Play.md) | Starts or resumes playback of the animation. |
| [Pause](Pause.md) | Pauses the animation if it is already playing. |
| [Stop](Stop.md) | Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is va |
| [GetState](GetState.md) | Returns the current state of this `animation_controller`. |
| [IsValid](IsValid.md) | Succeeds if this `animation_controller`s target is still valid (i.e., the target has not been disposed of either via `Di |
| [SetAnimation](SetAnimation.md) | Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See no |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
