# has_tags.AddTag

> Summary: Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<native_callable><public>(Tag:tag)<transacts>:tag_key
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddTag the same tag instance twice to an entity as has_tags → RemoveTag with one key` → `sameInstanceKeysEqual=false removeK1=ok stillHas=t`
- Partially verified (v44.00, in the editor): `AddTag → ContainsTag → RemoveTag on creative_device (the verification device itself)` → `deviceHas=t remove=ok after=f`
- Partially verified (v44.00, in the editor): `AddTag to a player → ContainsTag → RemoveTag (cleanup)` → `playerHas=t remove=ok after=f`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

Mark(Target:has_tags)<transacts>:tag_key =
    # 返ってきた tag_key でこの 1 個だけを外せる
    Target.AddTag(quest_item_tag{})
```
