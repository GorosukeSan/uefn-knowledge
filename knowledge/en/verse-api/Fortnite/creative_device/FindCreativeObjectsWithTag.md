# creative_device.FindCreativeObjectsWithTag

> Summary: Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindCreativeObjectsWithTag(...)` on a value of `creative_device`
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: deprecated

## Behavior in the editor
- Verified (v44.00, in the editor; ContainsTag and FindCreativeObjectsWithTag): `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag[a,b] / ContainsAllTags[a,b] / count from FindCreativeObjectsWithTag(a) → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0` (a tag added at runtime with AddTag is also found by Find. The second RemoveTag fails)

## Notes
- The overload that takes a tag instance is deprecated

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}

# このデバイスから、door_tag を持つオブジェクトを探す。
findcreativeobjectswithtag_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        var Count:int = 0
        for (Object : FindCreativeObjectsWithTag(door_tag)):
            set Count += 1
        Print("door_tag のオブジェクト: {Count} 個")
```
