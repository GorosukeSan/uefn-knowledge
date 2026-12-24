# Verse.ArcTan

> 要約: 逆正接です。2つの引数を渡す`ArcTan(Y, X)`を使うと、点がどの方向にあるかを角度で出せます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
ミニマップの矢印や、相手が自分から見てどちらにいるかを出すときに使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SpatialMath }

# From から見た To の方向。前が 0 度、左が正
GetHeadingDegrees(From:vector3, To:vector3)<reads>:float =
    Offset := To - From
    ArcTan(Offset.Left, Offset.Forward) * 180.0 / PiFloat
```

答えはラジアンで、`-π`より大きく`π`以下です。`Y`を先に書くのを忘れないでください。逆にすると、違う方向になります。

## 動きと注意点
- 同じ場所どうしで`ArcTan(0.0, 0.0)`になっても、`0.0`が返ります。
- 引数が1つの`ArcTan(X)`は、傾きから角度を出します。範囲は`-π/2`から`π/2`で、後ろ側の方向は区別できません。
- 上の角度は、ワールドの前を0度にした値です。キャラクターの向きを基準にしたいときは、その向きの角度を引きます。引いた答えが-180〜180度の外に出たら、360度を足すか引くかして戻します。

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse tangent (arctangent) of `X` as a value in radians such that:`-PiFloat/2.0 <= ArcTan(x) <= PiFloat/2.0`.
ArcTan<native><public>(X:float)<reads><predicts>:float

@vm_no_effect_token
@rtfm_always_open
# Returns the angle in radians at the origin between a ray pointing to `(X, Y)` and the positive `X` axis such that `-PiFloat < ArcTan(Y, X) <= PiFloat`.
# Returns `0.0` if `X=0.0 and Y=0.0`.
ArcTan<native><public>(Y:float, X:float)<reads><predicts>:float
```

## 関連
- [vector3](../vector3/README.md)
- [rotation](../rotation/README.md)
