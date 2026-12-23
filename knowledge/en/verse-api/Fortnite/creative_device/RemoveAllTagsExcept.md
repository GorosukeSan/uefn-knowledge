# creative_device.RemoveAllTagsExcept

> Summary: Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4300}
# Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; which tags were removed and which remained, via ContainsTag): `AddTag a, b, c → RemoveAllTagsExcept[probe_tag_b] → ContainsTag a / b / c → clean up` → `removed=1 a=0 b=1 c=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# 指定した種類以外のタグをすべて外す。
removealltagsexcept_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.AddTag(door_tag{})
        Self.AddTag(other_tag{})
        if (Self.RemoveAllTagsExcept[door_tag]):
            Print("door_tag 以外を外した")
        else:
            Print("外すタグが無かった")
```
