# has_objective

> Summary: Implemented by types that hold an `objective`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Implemented by types that hold an `objective`.
has_objective<native><public> := interface:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Objective` | `var<protected> Objective<native><public>:objective` | The objective this type holds. Write it with `SetObjective`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetObjective](SetObjective.md) | Replaces the objective. |
