# editable_vector_slider

> 要約: スライダーで編集するベクトルフィールド用の `editable`。比率維持・正規化の表示、成分の範囲などを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_slider<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_vector_slider:)Simulation_editable_vector_slider_Variance<private>():tuple(t, t, t, t) = external {}

    # Show the button that allows locking the vector aspect ratio.
    ShowPreserveRatio<public>:logic = external {}

    # Show the button that allows normalizing the vector.
    ShowNormalize<public>:logic = external {}

    # The minimum value allowed for each vector element.
    MinComponentValue<public>:?t = external {}

    # The maximum value allowed for each vector element.
    MaxComponentValue<public>:?t = external {}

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
| `ShowPreserveRatio` | `ShowPreserveRatio<public>:logic = external {}` | Show the button that allows locking the vector aspect ratio. |
| `ShowNormalize` | `ShowNormalize<public>:logic = external {}` | Show the button that allows normalizing the vector. |
| `MinComponentValue` | `MinComponentValue<public>:?t = external {}` | The minimum value allowed for each vector element. |
| `MaxComponentValue` | `MaxComponentValue<public>:?t = external {}` | The maximum value allowed for each vector element. |
| `SliderDelta` | `SliderDelta<public>:?t = external {}` | The amount the slider moves for each step. |
| `SliderExponent` | `SliderExponent<public>:?t = external {}` | Used to scale a slider exponentially. Common values are found within the range of 1-20. |
| `MouseLinearDeltaSensitivity` | `MouseLinearDeltaSensitivity<public>:float = external {}` | Used to change how sensitive the field value is when moving the slider via mouse cursor. |
| `MouseShiftMovePixelPerDelta` | `MouseShiftMovePixelPerDelta<public>:float = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Simulation_editable_vector_slider_Variance](Simulation_editable_vector_slider_Variance.md) |  |

## 仕様
- `ShowPreserveRatio := true` を付けたときの縦横比ボタンの挙動は UEFN 実機では未確認。
