# cubic_bezier_easing_function

> 要約: 3次ベジェのイージング関数（`easing_function` を継承）。基本的な値は `CubicBezierEasingFunctions` を参照。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `X0` | `X0<native><public>:float = external {}` |  |
| `Y0` | `Y0<native><public>:float = external {}` |  |
| `X1` | `X1<native><public>:float = external {}` |  |
| `Y1` | `Y1<native><public>:float = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

# 制御点を読んで、派生かどうかを調べる
Describe(E:cubic_bezier_easing_function):float =
    if (ease_in_cubic_bezier_easing_function[E]):
        E.X0
    else:
        E.X1
```
