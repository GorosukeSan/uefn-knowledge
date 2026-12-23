# editable_vector_number

> Summary: editable_vector_number
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Simulation`

## Declaration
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
