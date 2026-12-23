# has_objective

> Summary: Implemented by types that hold an `objective`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Implemented by types that hold an `objective`.
has_objective<native><public> := interface:
    # Replaces the objective.
    SetObjective<native_callable><public>(InObjective:objective)<transacts>:void = external {}

    # The objective this type holds.
    # Write it with `SetObjective`.
    var<protected> Objective<native><public>:objective
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Objective` | `var<protected> Objective<native><public>:objective` | The objective this type holds. Write it with `SetObjective`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetObjective](SetObjective.md) | Replaces the objective. |
