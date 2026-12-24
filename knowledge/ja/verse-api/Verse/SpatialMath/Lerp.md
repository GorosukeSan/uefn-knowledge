# SpatialMath.Lerp

> 要約: 2つの位置の間を、割合で求める関数。0で始まり、1で終わり、0.5で真ん中の位置が返ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
「2秒かけてここからあそこへ」のように、時間で進む移動の途中の位置を求めるときに使います。速さで進めたい移動や、行き先が動き続ける追いかけには向きません。そちらは方向と速さから1歩ずつ進めます（[vector3](../vector3/README.md)の例）。

`float`どうしの補間は`/Verse.org/Verse`の`Lerp`、回転は[Slerp](Slerp.md)です。

## 使い方
上の階まで行って戻る昇降台です。割合に`EaseInOut`で丸みを付けて、動き出しと止まり際をゆっくりにしています。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

two_floor_lift_component<public> := class<final_super>(component):

    # 上の階までの高さ（cm）
    @editable
    FloorHeight:float = 400.0

    @editable
    TravelSeconds:float = 2.0

    @editable
    WaitSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        Bottom := Entity.GetLocalTransform().Translation
        Top := Bottom + vector3{Up := FloorHeight}
        loop:
            Travel(Bottom, Top)
            Sleep(WaitSeconds)
            Travel(Top, Bottom)
            Sleep(WaitSeconds)

    Travel(From:vector3, To:vector3)<suspends>:void =
        StartTime := GetSimulationElapsedTime()
        Duration := Max(TravelSeconds, 0.1)
        loop:
            Ratio := Clamp((GetSimulationElapsedTime() - StartTime) / Duration, 0.0, 1.0)
            Current := Entity.GetLocalTransform()
            NewTransform := transform:
                Translation := Lerp(From, To, EaseInOut(Ratio))
                Rotation := Current.Rotation
                Scale := Current.Scale
            Entity.SetLocalTransform(NewTransform)
            if (Ratio >= 1.0):
                break
            Sleep(0.0)

    # 0と1はそのままで、両端をゆっくりにする
    EaseInOut(Ratio:float)<computes>:float =
        Ratio * Ratio * (3.0 - 2.0 * Ratio)
```

経った時間を毎回数え直しているので、1フレームの長さが変わっても、ほぼ`TravelSeconds`で着きます。「毎回0.02ずつ足す」と書くと、フレームの間隔しだいで速さが変わってしまいます。

## 動きと注意点
- 割合は0〜1に直されません。1.5なら終わりを通り越した先、-0.5なら始まりより手前の位置になります。時間から作った割合は、最後の1回で1を超えることがあるので、`Clamp`を通します。
- `Lerp(Current, Goal, 0.1)`を毎フレーム繰り返す書き方は、だんだん遅くなって近づく動きになります。フレームの間隔で速さが変わり、いつまでも行き先と完全には一致しません。
- 割合が1なら、返る値はちょうど終わりの位置です。
- キーフレームで決まった動きを繰り返すだけなら、毎フレーム計算しない[keyframed_movement_component](../keyframed_movement_component/README.md)の方が向いています。

## 宣言
```verse
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/Verse.org/SpatialMath:)Lerp<public>(From:vector3, To:vector3, Parameter:float)<reads><predicts>:vector3 = external {}
```

## 関連
- [Slerp](Slerp.md)
- [learn: イージング](https://learn.gorosuke.net/verse-math/move/easing/)
- [動く床](../../../uefn/06_Samples/MovingPlatform.md)
