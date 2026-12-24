# InterpolationTypes（モジュール）

> 要約: 小道具の動きの加速と減速を、よく使う5種類から選べるモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`

## 使い方
[keyframe_delta](../keyframe_delta/README.md)の`Interpolation`に入れます。次の例は、ゆっくり動き出して勢いよく落ちるプレス機です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

PressMotion(Height:float):[]keyframe_delta =
    Slam := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := -Height}}
        Time := 0.4
        Interpolation := InterpolationTypes.EaseIn
    Return := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := Height}}
        Time := 2.0
        Interpolation := InterpolationTypes.EaseInOut
    array{Slam, Return}
```

迷ったら、床や扉のような往復する物は`EaseInOut`、落ちる物は`EaseIn`、飛び出して止まる物は`EaseOut`から試します。何も書かなければ`Linear`です。

## 動きと注意点
区間が切り替わるたびに、加速と減速がやり直されます。回転を3つに分けて1周させるようなときは、`Linear`にしないと、区切りごとに止まって見えます。

自分で曲線を決めたいときは[cubic_bezier_parameters](../cubic_bezier_parameters/README.md)を使います。

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `Linear` | `cubic_bezier_parameters` | 一定の速さ |
| `Ease` | `cubic_bezier_parameters` | ゆっくり始まり、速くなり、ゆっくり終わる。終わりのほうが少しゆっくり |
| `EaseIn` | `cubic_bezier_parameters` | ゆっくり始まり、だんだん速くなる |
| `EaseOut` | `cubic_bezier_parameters` | 速く始まり、だんだんゆっくりになる |
| `EaseInOut` | `cubic_bezier_parameters` | ゆっくり始まり、ゆっくり終わる。始まりと終わりが対称 |

## 関連
- [keyframe_delta](../keyframe_delta/README.md)
- [cubic_bezier_parameters](../cubic_bezier_parameters/README.md)
- [animation_controller](../animation_controller/README.md)
