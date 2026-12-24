# ease_in_cubic_bezier_easing_function

> 要約: ゆっくり始まり、終わりに向かって速くなるイージングです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
落ちてくる天井、発進するロケット、画面の外へ去る物のように、勢いが付いたまま終わる動きに使います。

## 使い方
```verse
# 重い天井が落ちてくる
Step := keyframed_movement_delta:
    Transform := transform{Translation := vector3{Up := -400.0}, Scale := vector3{}}
    Duration := 0.8
    Easing := ease_in_cubic_bezier_easing_function{}
```

## 動きと注意点
- いちばん速いところで急に止まります。床に当たる音や揺れを、`FinishedEvent`に合わせて出すと、止まり方に説得力が出ます。静かに止まってほしい物には向きません。
- 時間が4分の1、半分、4分の3のときの進み具合は、0.09、0.32、0.62でした（v44.00）。

## 宣言
```verse
# `EaseIn` animations start slow, then speed up towards the end.
ease_in_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## 関連
- [ease_out_cubic_bezier_easing_function](../ease_out_cubic_bezier_easing_function/README.md)
- [曲線の選び方](../Easing/README.md)
