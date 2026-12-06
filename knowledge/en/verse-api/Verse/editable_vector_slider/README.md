# editable_vector_slider

> Summary: editable_vector_slider
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Simulation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_slider<public>(t:type) := class<final><computes>(editable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ShowPreserveRatio` | `ShowPreserveRatio<public>:logic = external {}` | Show the button that allows locking the vector aspect ratio. |
| `ShowNormalize` | `ShowNormalize<public>:logic = external {}` | Show the button that allows normalizing the vector. |
| `MinComponentValue` | `MinComponentValue<public>:?t = external {}` | The minimum value allowed for each vector element. |
| `MaxComponentValue` | `MaxComponentValue<public>:?t = external {}` | The maximum value allowed for each vector element. |
| `SliderDelta` | `SliderDelta<public>:?t = external {}` | The amount the slider moves for each step. |
| `SliderExponent` | `SliderExponent<public>:?t = external {}` | Used to scale a slider exponentially. Common values are found within the range of 1-20. |
| `MouseLinearDeltaSensitivity` | `MouseLinearDeltaSensitivity<public>:float = external {}` | Used to change how sensitive the field value is when moving the slider via mouse cursor. |
| `MouseShiftMovePixelPerDelta` | `MouseShiftMovePixelPerDelta<public>:float = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Simulation_editable_vector_slider_Variance](Simulation_editable_vector_slider_Variance.md) |  |
