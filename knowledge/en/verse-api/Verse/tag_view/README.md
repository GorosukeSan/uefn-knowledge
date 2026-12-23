# tag_view

> Summary: A queryable collection of tags.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Simulation/Tags`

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
| Function | Description (digest) |
| --- | --- |
| [Has](Has.md) | Determine if TagToCheck is present in this container, also checking against parent tags {"A.1"}.Has("A") will return Tru |
| [HasAny](HasAny.md) | Checks if this container contains ANY of the tags in the specified container, also checks against parent tags {"A.1"}.Ha |
| [HasAll](HasAll.md) | Checks if this container contains ALL of the tags in the specified container, also checks against parent tags {"A.1","B. |

## Notes
- Deprecated: use the `has_tags` interface.
