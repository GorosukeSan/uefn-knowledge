# has_tags.RemoveTag

> Summary: Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<native_callable><public>(Key:tag_key)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveTag with the key from X's AddTag on another entity Y that has a tag of the same type` → `keyFromXonY=fail Y=t X=t`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

MarkAndUnmark(Target:has_tags)<transacts>:void =
    Key := Target.AddTag(quest_item_tag{})
    if (Target.RemoveTag[Key]):
        Print("tag removed")
```
