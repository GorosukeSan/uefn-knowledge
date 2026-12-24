# keyframed_movement_component.SetKeyframes

> 要約: 動きの道のりを、区切りの配列で渡します。それぞれの区切りには「前の位置からどれだけ変えるか」と「何秒かけるか」を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 横へ開いて、少し止まる。これを往復させる
sliding_door_component<public> := class<final_super>(component):
    @editable
    SlideCentimeters:float = 200.0

    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Steps := array:
                MakeStep(vector3{Left := SlideCentimeters}, 1.0)
                MakeStep(vector3{}, 2.0)
            Mover.SetKeyframes(Steps, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()

    MakeStep(Move:vector3, Seconds:float):keyframed_movement_delta =
        Delta := transform:
            Translation := Move
            Scale := vector3{}
        keyframed_movement_delta:
            Transform := Delta
            Duration := Seconds
            Easing := ease_in_out_cubic_bezier_easing_function{}
```

ワールドの座標ではなく差で書くので、`entity`をどこに置いても同じコードが使えます。基準になるのは、`SetKeyframes`を呼んだときの位置です。動きの無い区切りを挟むと、その秒数だけ止まります。

くり返し方は2つ目の引数で選びます。

| 渡す物 | 動き |
| --- | --- |
| `oneshot_keyframed_movement_playback_mode{}` | 1回だけ動いて止まる |
| `loop_keyframed_movement_playback_mode{}` | 最後まで行くと、最初から始まる |
| `pingpong_keyframed_movement_playback_mode{}` | 最後まで行くと、逆向きにたどって戻る |

## 動きと注意点
**`transform`には`Scale := vector3{}`を必ず書きます。** 大きさも「足す量」として扱われるためです。`transform{Translation := …}`のように`Scale`を省くと、`transform`のデフォルトの1が足されます。v44.00で1回再生すると、1倍だった物が2倍になりました。`Transform`のフィールドごと書かない場合は、足す量は0です。

呼ぶだけでは動き始めません。続けて`Play()`します。動いている途中で呼ぶと、今の動きは止まります。

空の配列を渡しても、前の設定は消えずに残ります（v44.00）。止めたいときは`Stop()`を呼びます。

ループで元の場所に戻る動きを作るなら、差を全部足して0になるようにします。ずれがあると、最初に戻る瞬間に位置が飛びます。

## 宣言
```verse
# Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void
```

## 関連
- [往復する足場](../../../uefn/06_Samples/MovingPlatform.md)
