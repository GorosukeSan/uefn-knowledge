# tag_view.Has

> Summary: Determine if TagToCheck is present in this container, also checking against parent tags {"A.1"}.Has("A") will return True, {"A"}.Has("A.1") will return False If TagToCheck is not Valid it will always return False.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Determine if TagToCheck is present in this container, also checking against parent tags {"A.1"}.Has("A") will return True, {"A"}.Has("A.1") will return False If TagToCheck is not Valid it will always return False.
Has<public>(TagToCheck:tag)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `GetTags().Has[a] of the verification device before and after AddTag (the new API)` → `device GetTags().Has before=f afterAddTag=t`
- v44.00: `AddTag a child-class tag to a device → GetTags().Has[parent] / Has[child]` → `afterAddChild: hasParent=t hasChild=t`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

HasQuestTag(View:tag_view, Tag:quest_item_tag)<reads><decides>:void =
    View.Has[Tag]
```
