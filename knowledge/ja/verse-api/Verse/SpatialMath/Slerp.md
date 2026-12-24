# SpatialMath.Slerp

> 要約: 2つの回転の間を、割合で求める関数。急に向きを変えず、なめらかに回したいときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
割合に0を渡すと始まりの向き、1で終わりの向き、0.5でちょうど真ん中の向きが返ります。扉を1.5秒かけて開く、砲塔がゆっくり狙いを付ける、といった動きに使います。位置の補間は[Lerp](Lerp.md)です。

## 使い方
1秒に回れる角度に上限がある砲塔です。目標の方へ少しずつ向き、近づいたらぴったり合わせます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

slow_turret_component<public> := class<final_super>(component):

    # この位置を狙う（ワールド、cm）
    @editable
    AimPoint:vector3 = vector3{}

    @editable
    DegreesPerSecond:float = 45.0

    OnSimulate<override>()<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            TurnToward(AimPoint, DegreesPerSecond * (Now - LastTime))
            set LastTime = Now

    TurnToward(Target:vector3, MaxDegrees:float):void =
        Current := Entity.GetGlobalTransform()
        Offset := Target - Current.Translation
        if (not Offset.IsAlmostZero[1.0]):
            Goal := MakeShortestRotationBetween(vector3{Forward := 1.0}, Offset)
            Remaining := AngularDistanceDegrees(Current.Rotation, Goal)
            NewRotation :=
                if (Remaining <= MaxDegrees):
                    Goal
                else:
                    Slerp(Current.Rotation, Goal, MaxDegrees / Remaining)
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := NewRotation
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

残りの角度を`AngularDistanceDegrees`で調べ、「今回進んでよい角度 ÷ 残りの角度」を割合にしています。こうすると、遠くても近くても同じ速さで回ります。始まりと終わりの時刻が決まっている動きなら、経った時間の割合を渡すだけで済みます（[rotation](../rotation/README.md)の扉の例）。

## 動きと注意点
- 必ず近い方を通ります。270度回すつもりで終わりの向きを渡しても、逆へ90度回って着きます。遠回りさせたい場合は、角度の`float`を自分で増やして、毎回`MakeRotationDegrees`で作ります。
- 割合は0〜1で渡す決まりですが、外の値を渡しても直されません。1を超えると行き過ぎます。時間から計算した割合は超えることがあるので、`Clamp(Ratio, 0.0, 1.0)`を通してから渡してください。
- ちょうど180度離れた2つの向きでは、どちら回りになるかを選べません。
- `/UnrealEngine.com/Temporary/SpatialMath`の`Slerp[]`は、割合が0〜1の外だと失敗します。こちらは失敗しないので、移すときは`Clamp`を足します。

## 宣言
```verse
@vm_no_effect_token
# Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expects `0.0 <= Ratio <= 1.0`.
Slerp<native><public>(InitialRotation:rotation, FinalRotation:rotation, Ratio:float)<reads><converges><predicts>:rotation
```

## 関連
- [Lerp](Lerp.md)
- [MakeShortestRotationBetween](MakeShortestRotationBetween.md)
