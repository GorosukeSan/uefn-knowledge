# editable_vector_number

> Summary: editable_vector_number
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Simulation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_number<public>(t:type) := class<final><computes>(editable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ShowPreserveRatio` | `ShowPreserveRatio<public>:logic = external {}` | Show the button that allows locking the vector aspect ratio. |
| `ShowNormalize` | `ShowNormalize<public>:logic = external {}` | Show the button that allows normalizing the vector. |
| `MinComponentValue` | `MinComponentValue<public>:?t = external {}` | The minimum value allowed for each vector element. |
| `MaxComponentValue` | `MaxComponentValue<public>:?t = external {}` | The maximum value allowed for each vector element. |
| `SpinBoxDelta` | `SpinBoxDelta<public>:?t = external {}` | Snap the spinbox to the nearest delta. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Simulation_editable_vector_number_Variance](Simulation_editable_vector_number_Variance.md) |  |
