# linear_easing_function

> 要約: 始めから終わりまで同じ速さで動かすイージングです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
ベルトコンベア、回り続ける歯車、時計の針のように、機械的に動く物に使います。いくつかのキーフレームをつないで、止まらずに進ませたいときにも向いています。

`keyframed_movement_delta`の`Easing`を書かないと、この曲線になります。加速や減速を付けたくなったら、ほかの曲線を指定します（[選び方](../Easing/README.md)）。

## 使い方
```verse
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Left := 500.0}, Scale := vector3{}}
    Duration := 4.0
    Easing := linear_easing_function{}
```

## 動きと注意点
- 扉やリフトに使うと、動き出しと止まるところがぎくしゃくして見えます。人の目に触れる往復の動きには、[ease_in_out_cubic_bezier_easing_function](../ease_in_out_cubic_bezier_easing_function/README.md)が自然です。

## 宣言
```verse
# `Linear` animations move at a constant speed.
linear_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## 関連
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
