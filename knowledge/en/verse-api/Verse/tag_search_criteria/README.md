# tag_search_criteria

> Summary: Advanced tag search criteria
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
@deprecated {Message := "`tag_search_criteria` is part of the old tag API. Use `FindCreativeObjectsWithTag` with a `tag` type instead."}
# Advanced tag search criteria
tag_search_criteria<native><public> := class:
    # Tags required to be on the object.
    RequiredTags<native><public>:[]tag = external {}

    # Tags that are used if no required tags are specified. These are treated as if any of them will do.
    PreferredTags<native><public>:[]tag = external {}

    # Tags that may NOT be on the object. All items with these tags are excluded from the search.
    ExclusionTags<native><public>:[]tag = external {}

    # Flag to request sorting the results by tag.
    SortType<native><public>:tag_search_sort_type = external {}
```

- `@deprecated {Message := "`tag_search_criteria` is part of the old tag API. Use `FindCreativeObjectsWithTag` with a `tag` type instead."}`: deprecated

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RequiredTags` | `RequiredTags<native><public>:[]tag = external {}` | Tags required to be on the object. |
| `PreferredTags` | `PreferredTags<native><public>:[]tag = external {}` | Tags that are used if no required tags are specified. These are treated as if any of them will do. |
| `ExclusionTags` | `ExclusionTags<native><public>:[]tag = external {}` | Tags that may NOT be on the object. All items with these tags are excluded from the search. |
| `SortType` | `SortType<native><public>:tag_search_sort_type = external {}` | Flag to request sorting the results by tag. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of tag_search_criteria{}` → `required=0 preferred=0 exclusion=0 sorted=true`
