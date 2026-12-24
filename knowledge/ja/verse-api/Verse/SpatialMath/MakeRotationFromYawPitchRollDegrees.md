# SpatialMath.MakeRotationFromYawPitchRollDegrees

> 要約: 左右（yaw）・上下（pitch）・傾き（roll）の3つの角度から向きを作る関数。角度をエディターで決めたいときや、視点の角度を扱うときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
大砲やカメラのように「右へ30度、上へ15度」と数字で向きを決めたい物に向いています。向けたい相手の位置が分かっているなら、角度を計算するより[MakeShortestRotationBetween](MakeShortestRotationBetween.md)へ方向を渡す方が簡単です。

| 引数 | 正の角度で |
| --- | --- |
| `YawAngle` | 右を向く |
| `PitchAngle` | 上を向く |
| `RollAngle` | 左側が上がる |

左右の向きは、[MakeRotationDegrees](MakeRotationDegrees.md)に上の軸を渡したときと逆です。

## 使い方
詳細パネルで決めた角度へ、置いたときの向きを基準にして向けるcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

cannon_aim_component<public> := class<final_super>(component):

    # 右が正（度）
    @editable
    YawDegrees:float = 30.0

    # 上が正（度）
    @editable
    PitchDegrees:float = 15.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Placed := Entity.GetLocalTransform()
        Aim := MakeRotationFromYawPitchRollDegrees(YawDegrees, PitchDegrees, 0.0)
        NewTransform := transform:
            Translation := Placed.Translation
            Rotation := Aim * Placed.Rotation
            Scale := Placed.Scale
        Entity.SetLocalTransform(NewTransform)
```

`Aim * Base`の順なので、角度は「置いた向きから見て」右や上になります。逆に`Base * Aim`と書くと、ワールドの軸で回るため、傾けて置いた砲台では違う方へ向きます。

## 動きと注意点
- 当たる順番は、左右、上下、傾きの順です。後の2つは、先に回った後の自分の軸で回ります。左右を決めてから上下を振る砲台の動きと同じです。
- 位置から左右の角度を求める場合は、符号に気をつけます。`ArcTan(Offset.Left, Offset.Forward)`は左が正なので、この関数へ渡すときは符号を逆にします。
- 読み戻すのは[GetYawPitchRollDegrees](../rotation/GetYawPitchRollDegrees.md)です。左右と傾きが-180〜180度に直されるので、200度で作ると-160度で返ります。
- `MakeRotationFromEulerDegrees`は、軸の順番も符号も違う別の決まりです。同じ3つの数を渡しても、別の向きになります。

## 宣言
```verse
@vm_no_effect_token
# Degrees version of `MakeRotationFromYawPitchRollRadians`
MakeRotationFromYawPitchRollDegrees<native><public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><converges><predicts>:rotation
```

## 関連
- [rotation](../rotation/README.md)
- [2つのSpatialMathの違い](../../UnrealEngine/SpatialMath/README.md)
