# slider_regular

> Summary: Slider with a text value. Displays a slider, its progress bar and value.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Slider with a text value. Displays a slider, its progress bar and value.
slider_regular<native><public> := class<final>(widget):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultValue` | `DefaultValue<native><public>:float = external {}` | The value to display to the user. Used only during initialization of the widget and not modified by SetValue. |
| `DefaultMinValue` | `DefaultMinValue<native><public>:float = external {}` | The minimum value that the slider can haver. Used only during initialization of the widget and not modified by SetMinValue. |
| `DefaultMaxValue` | `DefaultMaxValue<native><public>:float = external {}` | The maximum value that the slider can haver. Used only during initialization of the widget and not modified by SetMaxValue. |
| `DefaultStepSize` | `DefaultStepSize<native><public>:float = external {}` | The amount to adjust the value by, when using a controller or keyboard. Used only during initialization of the widget and not modified by SetStepSize. |

## Functions
| Function | Description (digest) |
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
