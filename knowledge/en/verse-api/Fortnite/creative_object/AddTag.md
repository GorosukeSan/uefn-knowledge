# creative_object.AddTag

> Summary: Adds a `tag` instance to this object. Returns a `tag_key` that is uniquely associated with the added instance.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Adds a `tag` instance to this object. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<override><native><final>(Tag:tag)<transacts>:tag_key
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): on a derived creative_device (the test device itself), `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag / ContainsAllTags / FindCreativeObjectsWithTag → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0` (not verified on creative_object itself)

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
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Key := Prop.AddTag(door_tag{})
        if (Prop.ContainsTag[door_tag]):
            Print("door_tag が付いた")
        if (Prop.RemoveTag[Key]):
            Print("door_tag を外した")
```
