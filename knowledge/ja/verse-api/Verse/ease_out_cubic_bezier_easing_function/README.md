# ease_out_cubic_bezier_easing_function

> 要約: 始めがいちばん速く、終わりに向かって遅くなるイージングです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
外から飛び込んできて定位置に止まる物に使います。せり上がる表彰台、降りてくる看板、画面に入ってくる目印などです。

## 使い方
```verse
# 表彰台が床からせり上がる
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := 150.0}, Scale := vector3{}}
    Duration := 1.2
    Easing := ease_out_cubic_bezier_easing_function{}
```

## 動きと注意点
- 止まった状態からいきなり速く動くので、人が乗る足場に使うと、乗っている人には急発進に見えます。
- [ease_in_cubic_bezier_easing_function](../ease_in_cubic_bezier_easing_function/README.md)をちょうど逆にした曲線です。出てくるときはこちら、去るときは向こうを使うと、組として揃って見えます。
- 時間が4分の1、半分、4分の3のときの進み具合は、0.38、0.68、0.91でした（v44.00）。

## 宣言
```verse
# `EaseOut` animations start fast, then slow down towards the end.
ease_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## 関連
- [曲線の選び方](../Easing/README.md)
