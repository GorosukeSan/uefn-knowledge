# entity.RemoveTag

> Summary: Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveTag K1 twice (keep K2)` → `first=ok again=fail stillContains=true`
- Partially verified (v44.00, in the editor): `Boundary input of passing another entity's tag_key (Y.RemoveTag[X's key]), and RemoveTag on the owner afterward` → `Y.RemoveTag(KX)=fail yHas=t xHas=t X.RemoveTag(KX)=ok Y.RemoveTag(KY)=ok` — second direction: calling RemoveTag twice on K1 gave first=ok, again=fail
- Verified (v44.00, in the editor; 2 ways: success of RemoveTag and ContainsTag for the remaining tags)

## Specification
- Only the 1 item the key points to is removed. The tag type is not looked at, so another tag of the same type (another key) stays (matches the UEFN editor record).
- Keys come from GUIDs and do not collide across entities. Passing another entity's key fails because it is not in that entity's `tag_component` (matches the UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# 付けたときのキーで 1 件だけ外す
Unmark(E:entity, Key:tag_key):logic =
    if (E.RemoveTag[Key]):
        true
    else:
        false
```
