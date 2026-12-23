# has_tags

> Summary: An interface representing a mutable collection of tags.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# An interface representing a mutable collection of tags.
has_tags<native><public> := interface<epic_internal>:
    # Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<native_callable><public>(Tag:tag)<transacts>:tag_key

    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<native_callable><public>(Key:tag_key)<transacts><decides>:void

    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<native_callable><public>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    # Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
    ContainsTag<native_callable><public>(tag_type:castable_subtype(tag))<decides><reads>:void

    # Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    # Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddTag](AddTag.md) | Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance. |
| [RemoveTag](RemoveTag.md) | Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise. |
| [RemoveAllTags](RemoveAllTags.md) | Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise. |
| [RemoveAllTagsExcept](RemoveAllTagsExcept.md) | Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwis |
| [ContainsTag](ContainsTag.md) | Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise. |
| [ContainsAllTags](ContainsAllTags.md) | Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means th |
| [ContainsAnyTag](ContainsAnyTag.md) | Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Put an entity and a creative_device in []has_tags and follow the same steps with AddTag / ContainsTag` → `entity,device=tt`
