# editable_slider

> Summary: editable_slider
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Simulation`

## Declaration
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

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MinValue` | `MinValue<public>:?t = external {}` | The minimum value of the editor slider. |
| `MaxValue` | `MaxValue<public>:?t = external {}` | The maximum value of the editor slider. |
| `SliderDelta` | `SliderDelta<public>:?t = external {}` | The amount the slider moves for each step. |
| `SliderExponent` | `SliderExponent<public>:?t = external {}` | Used to scale a slider exponentially. Common values are found within the range of 1-20. |
| `MouseLinearDeltaSensitivity` | `MouseLinearDeltaSensitivity<public>:float = external {}` | Used to change how sensitive the field value is when moving the slider via mouse cursor. |
| `MouseShiftMovePixelPerDelta` | `MouseShiftMovePixelPerDelta<public>:float = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Simulation_editable_slider_Variance](Simulation_editable_slider_Variance.md) |  |
