# slider_regular

> 要約: テキスト値付きのスライダーウィジェット。スライダーと進行バーと値を表示する。初期値・最小値・最大値・刻み幅の `Default…` フィールドを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Slider with a text value. Displays a slider, its progress bar and value.
slider_regular<native><public> := class<final>(widget):
    # The value to display to the user. Used only during initialization of the widget and not modified by SetValue.
    DefaultValue<native><public>:float = external {}

    # The minimum value that the slider can haver. Used only during initialization of the widget and not modified by SetMinValue.
    DefaultMinValue<native><public>:float = external {}

    # The maximum value that the slider can haver. Used only during initialization of the widget and not modified by SetMaxValue.
    DefaultMaxValue<native><public>:float = external {}

    # The amount to adjust the value by, when using a controller or keyboard. Used only during initialization of the widget and not modified by SetStepSize.
    DefaultStepSize<native><public>:float = external {}

    # Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value.
    SetValue<native><public>(InValue:float):void

    # Gets the value of the slider.
    GetValue<native><public>():float

    # Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
    SetMinValue<native><public>(InMinValue:float):void

    # Gets the minimum value of the slider.
    GetMinValue<native><public>():float

    # Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
    SetMaxValue<native><public>(InMaxValue:float):void

    # Gets the maximum value of the slider.
    GetMaxValue<native><public>():float

    # Sets the amount to adjust the value by, when using a controller or keyboard.
    SetStepSize<native><public>(InValue:float):void

    # Gets the amount to adjust the value by.
    GetStepSize<native><public>():float

    # Subscribable event that fires when the value of the slider has changed.
    OnValueChanged<public>():listenable(widget_message) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultValue` | `DefaultValue<native><public>:float = external {}` | The value to display to the user. Used only during initialization of the widget and not modified by SetValue. |
| `DefaultMinValue` | `DefaultMinValue<native><public>:float = external {}` | The minimum value that the slider can haver. Used only during initialization of the widget and not modified by SetMinValue. |
| `DefaultMaxValue` | `DefaultMaxValue<native><public>:float = external {}` | The maximum value that the slider can haver. Used only during initialization of the widget and not modified by SetMaxValue. |
| `DefaultStepSize` | `DefaultStepSize<native><public>:float = external {}` | The amount to adjust the value by, when using a controller or keyboard. Used only during initialization of the widget and not modified by SetStepSize. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetValue](SetValue.md) | Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value. |
| [GetValue](GetValue.md) | Gets the value of the slider. |
| [SetMinValue](SetMinValue.md) | Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the |
| [GetMinValue](GetMinValue.md) | Gets the minimum value of the slider. |
| [SetMaxValue](SetMaxValue.md) | Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the |
| [GetMaxValue](GetMaxValue.md) | Gets the maximum value of the slider. |
| [SetStepSize](SetStepSize.md) | Sets the amount to adjust the value by, when using a controller or keyboard. |
| [GetStepSize](GetStepSize.md) | Gets the amount to adjust the value by. |
| [OnValueChanged](OnValueChanged.md) | Subscribable event that fires when the value of the slider has changed. |
