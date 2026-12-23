# creative_device.ContainsAllTags

> Summary: Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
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

# 指定した種類のタグがすべて付いているかを調べる。
containsalltags_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.AddTag(door_tag{})
        Self.AddTag(other_tag{})
        if (Self.ContainsAllTags[array{door_tag, other_tag}]):
            Print("両方のタグが付いている")
```
