# float_range

> Summary: A range with a minimum and maximum value. For a value to fall inside of this range, the min value must be less than or equal to the max value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@experimental
# A range with a minimum and maximum value. For a value to fall inside of this range, the min value must be less than or equal to the max value.
float_range<native><public> := struct<concrete>:
    Minimum<native><public>:float = external {}

    @editable
    Maximum<native><public>:float = external {}
```

- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Minimum` | `Minimum<native><public>:float = external {}` |  |
| `Maximum` `@editable` | `Maximum<native><public>:float = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default of float_range{} and when created with Minimum > Maximum` → `default=(0.000000,0.000000) reversed=(2.000000,1.000000)`
- Partially verified (v44.00, in the editor): `A different construction: set Minimum > Maximum on a var with a default value, put it in an array and read it, return it through a function` → `set after default (3.000000,1.000000) | inArray (9.000000,-9.000000) | through function (7.000000,6.000000)`
- Partially verified (v44.00, in the editor): `Boundary inputs: Minimum = Maximum, reversed order of negative values (-1, -5), and reversed order of Inf and -Inf` → `equal (2.000000,2.000000) | negative reversed (-1.000000,-5.000000) | Inf reversed (Inf,-Inf)`

## Specification
- A struct of `/Verse.org/SceneGraph` (`@experimental`). It has only two fields, `Minimum:float` and `Maximum:float`, and both default to 0.0.
- There is no value checking at construction (Minimum > Maximum, Inf and NaN are accepted as is; UEFN, in the editor).
- The digest comment "for a value to be in the range, min <= max must hold" is a precondition for the users of the range (engine functions); the struct itself does not enforce it.
- There is no function to check whether a value is in a range or to Clamp to a range as of v43.12 (write `Clamp(X, R.Minimum, R.Maximum)` yourself. [Clamp](../Verse/Clamp.md) reorders the two ends, so it can be used as is even with a reversed float_range).

## Notes
- Creating it with Minimum > Maximum is not an error; the values are kept as they are.
- Because it is `@experimental`, it cannot be used in a published island.

## Example
```verse
using { /Verse.org/SceneGraph }
InRange(X:float, R:float_range)<computes><decides>:void =
    X >= Min(R.Minimum, R.Maximum)
    X <= Max(R.Minimum, R.Maximum)
```
