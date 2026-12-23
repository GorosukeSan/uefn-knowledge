# editable_vector_number

> 要約: ベクトル数値フィールド用の `editable`。比率維持・正規化の表示、成分の最小・最大値などを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_number<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_vector_number:)Simulation_editable_vector_number_Variance<private>():tuple(t, t, t) = external {}

    # Show the button that allows locking the vector aspect ratio.
    ShowPreserveRatio<public>:logic = external {}

    # Show the button that allows normalizing the vector.
    ShowNormalize<public>:logic = external {}

    # The minimum value allowed for each vector element.
    MinComponentValue<public>:?t = external {}

    # The maximum value allowed for each vector element.
    MaxComponentValue<public>:?t = external {}

    # Snap the spinbox to the nearest delta.
    SpinBoxDelta<public>:?t = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ShowPreserveRatio` | `ShowPreserveRatio<public>:logic = external {}` | Show the button that allows locking the vector aspect ratio. |
| `ShowNormalize` | `ShowNormalize<public>:logic = external {}` | Show the button that allows normalizing the vector. |
| `MinComponentValue` | `MinComponentValue<public>:?t = external {}` | The minimum value allowed for each vector element. |
| `MaxComponentValue` | `MaxComponentValue<public>:?t = external {}` | The maximum value allowed for each vector element. |
| `SpinBoxDelta` | `SpinBoxDelta<public>:?t = external {}` | Snap the spinbox to the nearest delta. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Simulation_editable_vector_number_Variance](Simulation_editable_vector_number_Variance.md) |  |
