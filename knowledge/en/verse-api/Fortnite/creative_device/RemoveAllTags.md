# creative_device.RemoveAllTags

> Summary: Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; which tags were removed and which remained, via ContainsTag): `AddTag a ×2, b → RemoveAllTags[probe_tag_a] → ContainsTag a / b → clean up` → `removed=1 afterA=0 afterB=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# 指定した種類のタグをすべて外す。
removealltags_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.AddTag(door_tag{})
        Self.AddTag(door_tag{})
        if (Self.RemoveAllTags[door_tag]):
            Print("door_tag をすべて外した")
        else:
            Print("外すタグが無かった")
```
