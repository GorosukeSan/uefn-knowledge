# cubic_bezier_easing_function

> 要約: 四つの数値で緩急の形を決める、イージングの基底クラスです。CSSの`cubic-bezier`と同じ考え方で、自分のイージングを作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
用意された5種類（[選び方](../Easing/README.md)）では足りないとき、例えば少し行きすぎてから戻る動きを付けたいときに使います。

## 使い方
このクラスは直接作れず、継承もできません。用意されたイージングを作るときに、`X0`から`Y1`までを自分の値で書きます。次の例では、看板が勢いよく上がり、少し行きすぎてから止まります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# keyframed_movement_componentと同じentityに付ける
# シーンに1回だけ入れる物の例。外して入れ直すと、その分また上がる
pop_up_sign_component<public> := class<final_super>(component):
    @editable
    RiseCentimeters:float = 200.0

    @editable
    RiseSeconds:float = 0.5

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            # Y0が1を超えるので、少し行きすぎてから戻る
            Overshoot := ease_out_cubic_bezier_easing_function{X0 := 0.34, Y0 := 1.56, X1 := 0.64, Y1 := 1.0}
            Change := transform{Translation := vector3{Up := RiseCentimeters}, Scale := vector3{}}
            Step := keyframed_movement_delta:
                Transform := Change
                Duration := RiseSeconds
                Easing := Overshoot
            Mover.SetKeyframes(array{Step}, oneshot_keyframed_movement_playback_mode{})
            Mover.Play()
```

四つとも書くので、元のクラスは`ease_out_cubic_bezier_easing_function`でなくても同じです。数値は、CSSのイージングを作るWebのツールで形を見ながら決められます。

## 動きと注意点
- 時間の割合に0から1の外を渡すと、0か1を渡したときの値になります（v44.00）。
- 返ってくる値は、0から1に収まるとは限りません。v44.00で`(0.3, -2.0, 0.7, 3.0)`を試すと、0.25のときに-0.39、0.9のときに1.42でした。明るさや透明度に使う場合は、結果も範囲に収めます。

## 宣言
```verse
@ignore_constructor_access_specifier
# Cubic bezier easing function. See CubicBezierEasingFunctions for some basic easing values.
cubic_bezier_easing_function<native><public> := class<concrete><computes><epic_internal>(easing_function):
    X0<native><public>:float = external {}

    Y0<native><public>:float = external {}

    X1<native><public>:float = external {}

    Y1<native><public>:float = external {}

    Evaluate<native><override>(Input:float):float
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `X0` / `Y0` | `float` | 一つ目の制御点。始まりの形を決める。 |
| `X1` / `Y1` | `float` | 二つ目の制御点。終わりの形を決める。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | 時間の割合（0〜1）を渡すと、進み具合を返す。`if`の条件の中では呼び出せない。 |

## 関連
- [Easing](../Easing/README.md)
- [easing_function](../easing_function/README.md)
