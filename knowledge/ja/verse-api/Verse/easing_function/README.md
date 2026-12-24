# easing_function

> 要約: 動きの緩急を表す、イージングの基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
どのイージングでも受け取れる関数やフィールドを作るときに、この型を使います。`keyframed_movement_delta`の`Easing`もこの型です。渡すのは`ease_out_cubic_bezier_easing_function{}`のような具体的なクラスで、選び方は[Easing](../Easing/README.md)の表にあります。

## 使い方
明るさを変える速さの付け方を、呼び出す側で選べる関数の例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Secondsは0より大きい値にする
FadeLight<public>(Light:sphere_light_component, Target:float, Seconds:float, Curve:easing_function)<suspends>:void =
    StartIntensity := Light.Intensity
    StartTime := GetSimulationElapsedTime()
    var Progress:float = 0.0
    loop:
        set Progress = Min(1.0, (GetSimulationElapsedTime() - StartTime) / Seconds)
        set Light.Intensity = Lerp(StartIntensity, Target, Curve.Evaluate(Progress))
        if (Progress >= 1.0):
            break
        Sleep(0.0)
```

`Evaluate`には、経過した時間の割合を0から1で渡します。返ってくるのは、その時点でどこまで進んでいるかです。

## 動きと注意点
- 0から1の外を渡すと、端の値になります。v44.00では、`linear_easing_function{}`に1.5を渡すと1.0でした。
- `Evaluate`は、`if`の条件のような失敗する可能性がある場所では呼び出せません。結果を変数に入れてから、条件に使います。
- このクラスを直接継承して、自分のイージングを作ることはできません。

## 宣言
```verse
# Base class for an animation easing function.
easing_function<native><public> := class<abstract><computes><epic_internal>:
    Evaluate<native><public>(Input:float):float
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | 時間の割合（0〜1）を渡すと、進み具合を返す。 |

## 関連
- [Easing](../Easing/README.md)
- [cubic_bezier_easing_function](../cubic_bezier_easing_function/README.md)
- [keyframed_movement_delta](../keyframed_movement_delta/README.md)
