# ease_cubic_bezier_easing_function

> 要約: すばやく動き出し、長めに減速して止まるイージングです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
操作への反応として動く物に向いています。半分の時間で8割まで進むので、押したらすぐ動いたと感じられて、止まるところは柔らかく見えます。CSSの`ease`と同じ曲線です。

## 使い方
```verse
# ボタンを押したら、レバーが倒れるように下がる
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := -20.0}, Scale := vector3{}}
    Duration := 0.3
    Easing := ease_cubic_bezier_easing_function{}
```

## 動きと注意点
- 名前の似た[ease_in_out_cubic_bezier_easing_function](../ease_in_out_cubic_bezier_easing_function/README.md)は、始めと終わりが対称です。こちらは始めが速い分、往復させると行きと帰りで違う動きに見えます。往復には対称のほうを使います。
- 時間が4分の1、半分、4分の3のときの進み具合は、0.41、0.80、0.96でした（v44.00）。

## 宣言
```verse
# `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start.
ease_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## 関連
- [曲線の選び方](../Easing/README.md)
