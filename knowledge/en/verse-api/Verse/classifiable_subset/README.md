# classifiable_subset

> Summary: A `classifiable_subset` is a container that holds a set of elements. A classifiable_subset can hold multiple elements of the same type.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@experimental
# A `classifiable_subset` is a container that holds a set of elements. A classifiable_subset can hold multiple elements of the same type.
classifiable_subset<native><public>(element_type:type) := class<final><computes><internal>:
    (/Verse.org/Verse/classifiable_subset:)Verse_classifiable_subset_Variance<private>():tuple(element_type, element_type, element_type) = external {}

    # Temporary function for constraining variance correctly.
    CovarianceConstraint<protected>():?element_type = external {}
```

- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_classifiable_subset_Variance](Verse_classifiable_subset_Variance.md) |  |
| [CovarianceConstraint](CovarianceConstraint.md) | Temporary function for constraining variance correctly. |
| [Contains](Contains.md) (extension) | Succeeds if `element_type` is present in `InSet`. |
| [ContainsAll](ContainsAll.md) (extension) | Succeeds if all the `element_types` are present in `InSet`. |
| [ContainsAny](ContainsAny.md) (extension) | Succeeds if any of the `element_types` are present in `InSet`. |
| [FilterByType](FilterByType.md) (extension) | Returns a new set that contains all the elements in `InSet` that are of type `element_type`. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Contains on an empty set and on the union of {a} + {parent}` → `empty.tag=f union.a=t union.parent=t union.child=f`
