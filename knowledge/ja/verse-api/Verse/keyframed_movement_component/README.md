# keyframed_movement_component

> 要約: エンティティのテレポートと、単純なキーフレームアニメーションを提供するコンポーネント。再生・停止・一時停止などのイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Provides teleportation and simple keyframe-based animation for an entity. Animations play back in the Pre-Physics tick phase. When animating an entity with a parent_constraint, animation will be relative to the parent entity.
keyframed_movement_component<native><public> := class<final><final_super>(component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StoppedEvent` | `StoppedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animation is Stopped. |
| `PlayedEvent` | `PlayedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animation begins or resumes Playing. |
| `PausedEvent` | `PausedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animation is Paused. |
| `Duration` | `var<private> Duration<native><public>:?float = external {}` | Gets the duration in seconds this keyframed movement will take. Fails if a fixed duration is not known (ex: looping animations). |
| `FinishedEvent` | `FinishedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animations ends, failing if the animation is of infinite duration |
| `KeyframeReachedEvent` | `KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}` | Signaled when any keyframe is reached. (Keyframe:int, IsReversed:logic). |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Pause](Pause.md) | Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused. |
| [Play](Play.md) | Begin or resume playback. |
| [Stop](Stop.md) | Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew. |
| [IsPlaying](IsPlaying.md) | Is the animation currently playing? |
| [IsPaused](IsPaused.md) | Is the animation paused? |
| [SetKeyframes](SetKeyframes.md) | Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not s |
| [HasValidAnimation](HasValidAnimation.md) | Is there a valid set of playable keyframes? |
