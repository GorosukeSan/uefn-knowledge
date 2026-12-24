# ease_in_out_cubic_bezier_easing_function

> 要約: ゆっくり動き出し、ゆっくり止まる、始めと終わりが対称のイージングです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
扉、リフト、往復する足場など、場面の中で行ったり来たりする物の第一候補です。対称なので、逆向きに再生しても同じ動きに見えます。

## 使い方
```verse
# 人を乗せて上がるリフト
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := 600.0}, Scale := vector3{}}
    Duration := 3.0
    Easing := ease_in_out_cubic_bezier_easing_function{}
```

## 動きと注意点
- イージングはキーフレームごとに掛かります。長い道のりをいくつものキーフレームに分け、すべてにこれを付けると、そのたびに止まりかけます。途中で止めたくない場合は、間のキーフレームを[linear_easing_function](../linear_easing_function/README.md)にします。
- 時間が4分の1、半分、4分の3のときの進み具合は、0.13、0.50、0.87でした（v44.00）。

## 宣言
```verse
# `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
ease_in_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## 関連
- [扉や足場をなめらかに動かす](../../../uefn/06_Samples/TweenMove.md)
- [曲線の選び方](../Easing/README.md)
