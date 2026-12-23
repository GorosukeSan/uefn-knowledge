# creative_device.RemoveTag

> Summary: Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; ContainsTag and FindCreativeObjectsWithTag): `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag[a,b] / ContainsAllTags[a,b] / count from FindCreativeObjectsWithTag(a) → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0` (a tag added at runtime with AddTag is also found by Find. The second RemoveTag fails)
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# AddTag が返した tag_key に対応するタグを外す。外せたら成功する。
removetag_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Key := Self.AddTag(door_tag{})
        if (Self.RemoveTag[Key]):
            Print("タグを外した")
        else:
            Print("外すタグが無かった")
```
