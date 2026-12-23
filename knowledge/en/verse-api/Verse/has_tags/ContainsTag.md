# has_tags.ContainsTag

> Summary: Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
ContainsTag<native_callable><public>(tag_type:castable_subtype(tag))<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ContainsTag (parent, child, the tag itself) on an entity that has only a child-class tag / only a parent-class tag` → `childOnly: parent?=t child?=t | parentOnly: parent?=t child?=f | baseTag?=t`
- Partially verified (v44.00, in the editor): `ContainsTag on an entity with no tags` → `empty=f`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

IsQuestItem(Target:has_tags)<reads><decides>:void =
    Target.ContainsTag[quest_item_tag]
```
