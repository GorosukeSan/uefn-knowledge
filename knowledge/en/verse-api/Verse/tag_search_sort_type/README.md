# tag_search_sort_type

> Summary: An enum that chooses whether the old tag search sorts its results by tag.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

The only place it is used is `SortType` on [tag_search_criteria](../tag_search_criteria/README.md). That class is deprecated, so new code has no use for this type.

| Value | Meaning |
| --- | --- |
| `Unsorted` | No sorting |
| `Sorted` | Sorted by tag. This is what you get when `SortType` is not written |

The current `FindCreativeObjectsWithTag` has no option for the order. When you need a fixed order, move the results into an array and sort them yourself, for example by number or distance.

## Declaration
```verse
tag_search_sort_type<native><public> := enum:
    Unsorted
    Sorted
```

## Related
- [generator](../generator/README.md)
