# editable_number

> Summary: editable_number
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Simulation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_number<public>(t:type) := class<final><computes>(editable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MinValue` | `MinValue<public>:?t = external {}` | The minimum value the editor allows. |
| `MaxValue` | `MaxValue<public>:?t = external {}` | The maximum value the editor allows. |
| `SpinBoxDelta` | `SpinBoxDelta<public>:?t = external {}` | Snap the spinbox to the nearest delta. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Simulation_editable_number_Variance](Simulation_editable_number_Variance.md) |  |
