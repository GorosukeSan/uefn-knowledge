# creative_device.AddTag

> Summary: Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<override><native><final>(Tag:tag)<transacts>:tag_key
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; ContainsTag and FindCreativeObjectsWithTag): `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag / ContainsAllTags / FindCreativeObjectsWithTag → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# オブジェクトにタグを付ける。外すときに使う tag_key が返る。
addtag_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Key := Self.AddTag(door_tag{})
        if (Self.ContainsTag[door_tag]):
            Print("door_tag が付いた")
        if (Self.RemoveTag[Key]):
            Print("door_tag を外した")
```
