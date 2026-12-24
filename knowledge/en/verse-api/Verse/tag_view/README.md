# tag_view
> Summary: The interface of the old tag API for checking which tags are present. It is deprecated; use [has_tags](../has_tags/README.md).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## How to rewrite
You no longer take a `tag_view` out with `GetTags()`; you ask the device or entity directly.

| Old | Now |
| --- | --- |
| `Device.GetTags().Has[my_tag{}]` | `Device.ContainsTag[my_tag]` |
| `Device.GetTags().HasAll[array{a_tag{}, b_tag{}}]` | `Device.ContainsAllTags[...]` |

You now pass the tag type, not a value. See [has_tags](../has_tags/README.md) for an example.

## Behavior and notes
All the functions also look at the parents of the tags present. If a child tag is present, asking for its parent succeeds. If only the parent is present, asking for the child fails.

With an empty array, `HasAny` always fails and `HasAll` always succeeds. If you build the array yourself, decide first what empty should mean.

## Declaration
```verse
@deprecated {Message := "`tag_view` is part of the old tag API. Use the `has_tags` interface instead."}
# A queryable collection of tags.
tag_view<native><public> := interface<epic_internal>:
    # Determine if TagToCheck is present in this container, also checking against parent tags {"A.1"}.Has("A") will return True, {"A"}.Has("A.1") will return False If TagToCheck is not Valid it will always return False.
    Has<public>(TagToCheck:tag)<decides><reads>:void

    # Checks if this container contains ANY of the tags in the specified container, also checks against parent tags {"A.1"}.HasAny({"A","B"}) will return True, {"A"}.HasAny({"A.1","B"}) will return False If InTags is empty/invalid it will always return False.
    HasAny<public>(InTags:[]tag)<decides><reads>:void

    # Checks if this container contains ALL of the tags in the specified container, also checks against parent tags {"A.1","B.1"}.HasAll({"A","B"}) will return True, {"A","B"}.HasAll({"A.1","B.1"}) will return False If InTags is empty/invalid it will always return True, because there were no failed checks.
    HasAll<public>(InTags:[]tag)<decides><reads>:void
```

- `@deprecated {Message := "`tag_view` is part of the old tag API. Use the `has_tags` interface instead."}`: deprecated

## Functions
| Function | Description |
| --- | --- |
| `Has` | Succeeds if the tag is present. |
| `HasAny` | Succeeds if any tag in the array is present. |
| `HasAll` | Succeeds if every tag in the array is present. |

## Related
- [has_tags](../has_tags/README.md)
- [tag](../tag/README.md)
