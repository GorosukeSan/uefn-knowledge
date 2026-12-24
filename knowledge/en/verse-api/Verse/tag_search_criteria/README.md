# tag_search_criteria

> Summary: Settings for the old search that combined conditions such as "must have this tag" and "exclude that one". It is deprecated in v44.10. New code uses `FindCreativeObjectsWithTag`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## Porting
The current `FindCreativeObjectsWithTag` takes a single tag type. With several conditions, search with the first and narrow the results in the conditions of the `for`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

trap_tag := class(tag){}
broken_tag := class(tag){}

trap_switch_device := class(creative_device):

    OnBegin<override>()<suspends>:void =
        for:
            Found : FindCreativeObjectsWithTag(trap_tag)
            Trap := trigger_device[Found]
            not Trap.ContainsTag[broken_tag]
        do:
            Trap.Enable()
```

| Old field | How to write it now |
| --- | --- |
| `RequiredTags` (all needed) | Search with the first, check the rest with `ContainsTag[]` or `ContainsAllTags[]` |
| `PreferredTags` (any of them, used only when `RequiredTags` is empty) | Give them a common parent tag and search for that |
| `ExclusionTags` (excluded) | `not Device.ContainsTag[…]` |
| `SortType` | Sort the results yourself (the old default was `Sorted`) |

If you often search for "any of these", give the tags a common parent. One search then finds them all ([tag](../tag/README.md)).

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

## Related
- [has_tags](../has_tags/README.md)
