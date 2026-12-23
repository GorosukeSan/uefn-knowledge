# editable_slider

> 要約: スライダーで編集する数値フィールド用の `editable`。最小値・最大値・刻み・指数・マウス感度などを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_slider<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_slider:)Simulation_editable_slider_Variance<private>():tuple(t, t, t, t) = external {}

    # The minimum value of the editor slider.
    MinValue<public>:?t = external {}

    # The maximum value of the editor slider.
    MaxValue<public>:?t = external {}

    # The amount the slider moves for each step.
    SliderDelta<public>:?t = external {}

    # Used to scale a slider exponentially. Common values are found within the range of 1-20.
    SliderExponent<public>:?t = external {}

    # Used to change how sensitive the field value is when moving the slider via mouse cursor.
    MouseLinearDeltaSensitivity<public>:float = external {}

    MouseShiftMovePixelPerDelta<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MinValue` | `MinValue<public>:?t = external {}` | The minimum value of the editor slider. |
| `MaxValue` | `MaxValue<public>:?t = external {}` | The maximum value of the editor slider. |
| `SliderDelta` | `SliderDelta<public>:?t = external {}` | The amount the slider moves for each step. |
| `SliderExponent` | `SliderExponent<public>:?t = external {}` | Used to scale a slider exponentially. Common values are found within the range of 1-20. |
| `MouseLinearDeltaSensitivity` | `MouseLinearDeltaSensitivity<public>:float = external {}` | Used to change how sensitive the field value is when moving the slider via mouse cursor. |
| `MouseShiftMovePixelPerDelta` | `MouseShiftMovePixelPerDelta<public>:float = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Simulation_editable_slider_Variance](Simulation_editable_slider_Variance.md) |  |
