# entity.AddTag

> Summary: Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<override><native><final>(Tag:tag)<transacts>:tag_key
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddTag a tag of the same type twice` → `contains=true keysEqual=false`
- Partially verified (v44.00, in the editor): `AddTag the same type twice, and look at the count of FindDescendantEntitiesWithTag and ContainsTag after RemoveTag in the order K1 → K2` → `find=1 remove1=ok contains=t remove2=ok contains=f` — second direction: contains=true keysEqual=false
- Verified (v44.00, in the editor; 2 ways: ContainsTag and the number of FindDescendantEntitiesWithTag results)

## Notes
- It is found by FindDescendantEntitiesWithTag right after adding only when that entity is in the scene. A tag added before entering the scene shows up in searches from the moment it enters (Unverified: not verified in the UEFN editor).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# 付けたタグのキーを返す。外すときは RemoveTag[Key] を使う
Mark(E:entity):tag_key =
    E.AddTag(special_tag{})

# 基底の型で問い合わせても見つかる
IsMarked(E:entity)<decides><reads>:void =
    E.ContainsTag[marker_tag]
```
