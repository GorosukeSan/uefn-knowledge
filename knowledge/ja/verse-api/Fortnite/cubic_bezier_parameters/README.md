# cubic_bezier_parameters

> 要約: 小道具の動きの加速と減速を、自分で決めるための4つの数です。CSSの`cubic-bezier()`と同じ決め方です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 使い方
用意された[InterpolationTypes](../InterpolationTypes/README.md)で足りないときに使います。次の例は、行き先を少し通り過ぎてから戻る、勢いのある動きです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

PopOut(Travel:vector3):keyframe_delta =
    keyframe_delta:
        DeltaTransform := transform{Translation := Travel}
        Time := 0.5
        Interpolation := cubic_bezier_parameters{X0 := 0.34, Y0 := 1.56, X1 := 0.64, Y1 := 1.0}
```

横が時間、縦が進み具合のグラフで、0から1までを結ぶ曲線の曲げ方を決めています。CSS用の曲線エディタで形を作って、出てきた4つの数をそのまま`X0`、`Y0`、`X1`、`Y1`に入れると楽です。

## 動きと注意点
`X0`と`X1`は0〜1です。範囲の外だと、`SetAnimation`を呼んだときにエラーになります。`Y0`と`Y1`に、この制限はありません。1を超える値を入れると、途中で行き先を通り過ぎる曲線になります。

## 宣言
```verse
# A structure for defining Bezier interpolation parameters.
# See https://en.wikipedia.org/wiki/B%C3%A9zier_curve for more info on Bezier curves.
cubic_bezier_parameters<native><public> := struct<computes>:
    # X value of the P1 control point. `0.0 <= X0 <= 1.0` or an error will be generated when calling `animation_controller.SetAnimation`.
    X0<native><public>:float = external {}

    # Y value of the P1 control point.
    Y0<native><public>:float = external {}

    # X value of the P2 control point. `0.0 <= X1 <= 1.0 or an error will be generated when calling `animation_controller.SetAnimation`.
    X1<native><public>:float = external {}

    # Y value of the P2 control point.
    Y1<native><public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `X0` | `float` | 1つ目の制御点の横（時間、0〜1） |
| `Y0` | `float` | 1つ目の制御点の縦（進み具合） |
| `X1` | `float` | 2つ目の制御点の横（時間、0〜1） |
| `Y1` | `float` | 2つ目の制御点の縦（進み具合） |

## 関連
- [InterpolationTypes](../InterpolationTypes/README.md)
- [keyframe_delta](../keyframe_delta/README.md)
