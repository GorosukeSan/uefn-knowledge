# editable_number

> 要約: 数値フィールド用の `editable`。最小値・最大値・スピンボックスの刻みを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_number<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_number:)Simulation_editable_number_Variance<private>():tuple(t, t, t) = external {}

    # The minimum value the editor allows.
    MinValue<public>:?t = external {}

    # The maximum value the editor allows.
    MaxValue<public>:?t = external {}

    # Snap the spinbox to the nearest delta.
    SpinBoxDelta<public>:?t = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MinValue` | `MinValue<public>:?t = external {}` | The minimum value the editor allows. |
| `MaxValue` | `MaxValue<public>:?t = external {}` | The maximum value the editor allows. |
| `SpinBoxDelta` | `SpinBoxDelta<public>:?t = external {}` | Snap the spinbox to the nearest delta. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Simulation_editable_number_Variance](Simulation_editable_number_Variance.md) |  |
