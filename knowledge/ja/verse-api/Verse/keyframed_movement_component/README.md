# keyframed_movement_component

> 要約: `entity`を、決めておいた道のりどおりに動かします。リフト、開く扉、往復する足場のように、動きが始めから決まっている物に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
毎フレーム`SetGlobalTransform`を呼ぶ方法と比べると、動きを最初に全部渡せるのが違いです。速さの計算やループを自分で書かずに済みます。v44.10で前と上へ600cm動かしたときは、上に乗った人も一緒に運ばれました。

プレイヤーを追いかける敵のように、行き先が途中で変わる物には向きません。その場合は、毎フレーム位置を書きます。

## 使い方
`entity`にこの`component`を付け、[SetKeyframes](SetKeyframes.md)で動きを渡してから`Play()`します。呼ばれるたびに上下を入れ替えるリフトの例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# リフトの entity に、keyframed_movement_component と一緒に付ける
lift_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 400.0

    @editable
    MoveSeconds:float = 2.0

    # 呼ぶ側が Signal する
    Called<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            loop:
                Called.Await()
                MoveAndWait(Mover, HeightCentimeters)
                Called.Await()
                MoveAndWait(Mover, -HeightCentimeters)
        else:
            Print("lift: keyframed_movement_component is missing")

    MoveAndWait(Mover:keyframed_movement_component, UpCentimeters:float)<suspends>:void =
        # 今の位置からの差で書く。大きさは変えないので Scale は 0
        Delta := transform:
            Translation := vector3{Up := UpCentimeters}
            Scale := vector3{}
        Step := keyframed_movement_delta{Transform := Delta, Duration := MoveSeconds}
        Mover.SetKeyframes(array{Step}, oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
        Mover.FinishedEvent.Await()
```

着いたことは`FinishedEvent`で分かります。`Sleep(MoveSeconds)`で待つより、途中で`Pause()`しても合うのでこちらが安全です。

## 動きと注意点
| 操作 | `entity`の位置 | 次の`Play()` |
| --- | --- | --- |
| `Pause()` | その場で止まる | 続きから動く |
| `Stop()` | その場で止まる | 始めから動く |

digestには`Stop()`で最初の位置へ戻るとありますが、v44.10で試すと、途中で止めても、最後まで動いたあとに呼んでも、その場に残りました。元の場所に戻したいときは、`Stop()`のあとに`SetGlobalTransform`で置きます。なめらかに戻すなら、今の位置から元の位置までの差を`SetKeyframes`に渡し、短い時間の1回だけの動きとして再生します。

`IsPlaying[]`は、一時停止中と、最後まで動き終わったあとには失敗します。止めた物が一時停止なのかを調べるのは`IsPaused[]`です。

`Play()`や`SetKeyframes`はロールバックできない関数なので、`if`の条件の中には書けません。`GetComponent[]`などの条件だけを`if`に入れ、本体で呼びます。

再生中に`SetGlobalTransform`を書いても、次のフレームで動きの位置に上書きされます。先に`Stop()`か`Pause()`で止めてください。止めて別の場所に置いた場合も、`Stop()`のあとの`Play()`は元の始点から動きます。

## 宣言
```verse
# Provides teleportation and simple keyframe-based animation for an entity. Animations play back in the Pre-Physics tick phase. When animating an entity with a parent_constraint, animation will be relative to the parent entity.
keyframed_movement_component<native><public> := class<final><final_super>(component):
    # Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
    Pause<native><public>():void

    # Begin or resume playback.
    Play<native><public>():void

    # Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
    Stop<public>():void = external {}

    # Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
    Stop<native><public>(BlendOutTime:float):void

    # Get the event that fires when the animation is Stopped.
    StoppedEvent<native><public>:listenable(tuple()) = external {}

    # Get the event that fires when the animation begins or resumes Playing.
    PlayedEvent<native><public>:listenable(tuple()) = external {}

    # Get the event that fires when the animation is Paused.
    PausedEvent<native><public>:listenable(tuple()) = external {}

    # Is the animation currently playing?
    IsPlaying<native><public>()<decides><reads>:void

    # Is the animation paused?
    IsPaused<native><public>()<decides><reads>:void

    # Gets the duration in seconds this keyframed movement will take. Fails if a fixed duration is not known (ex: looping animations).
    var<private> Duration<native><public>:?float = external {}

    # Get the event that fires when the animations ends, failing if the animation is of infinite duration
    FinishedEvent<native><public>:listenable(tuple()) = external {}

    # Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
    SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void

    # Is there a valid set of playable keyframes?
    HasValidAnimation<native><public>()<decides><reads>:void

    # Signaled when any keyframe is reached. (Keyframe:int, IsReversed:logic).
    KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `StoppedEvent` | `Stop()`で止まったときに届きます |
| `PlayedEvent` | 動き始めたときと、再開したときに届きます |
| `PausedEvent` | 一時停止したときに届きます |
| `Duration` | 片道の合計秒数。1回だけ動かす設定のときに入り、ループと往復では空です |
| `FinishedEvent` | 最後まで動き終わったときに届きます |
| `KeyframeReachedEvent` | 区切りに着くたびに、番号と逆向きかどうかを渡します |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Pause` | その場で一時停止します |
| `Play` | 動かし始めます。一時停止中なら続きから動きます |
| `Stop` | その場で止め、次は始めから動くようにします |
| `IsPlaying` | 動いている間は成功します |
| `IsPaused` | 一時停止中なら成功します |
| [SetKeyframes](SetKeyframes.md) | 動きの道のりとくり返し方を設定します |
| `HasValidAnimation` | 動きが設定されていれば成功します |

## 関連
- [往復する足場](../../../uefn/06_Samples/MovingPlatform.md)
