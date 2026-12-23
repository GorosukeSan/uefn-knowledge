# has_tags.RemoveAllTags

> Summary: Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTags<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveAllTags[p24_parent_tag] on an entity with child, parent and a` → `removeParent=ok parent?=f child?=f a?=t`
- Partially verified (v44.00, in the editor): `RemoveAllTags[p24_child_tag] on an entity that has only parent` → `removeChildOnParent=fail parent?=t`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

Clear(Target:has_tags)<transacts>:void =
    # 1 個でも外れたら成功
    if (Target.RemoveAllTags[quest_item_tag]):
        Print("removed")
```
