# creative_device_base.FindCreativeObjectsWithTag

> Summary: Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindCreativeObjectsWithTag(...)` on a value of `creative_device_base`
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddTag(probe_tag_a{}) → ContainsTag / ContainsAnyTag / ContainsAllTags / FindCreativeObjectsWithTag → RemoveTag ×2` → `before=0 afterAdd=1 any=1 all=0 found=1 afterRemove=0 removeAgain=0` (a call written as `FindCreativeObjectsWithTag(...)` inside a creative_device; which declaration it resolved to is not verified)

## Notes
- The overload that takes a tag instance is deprecated

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}

# creative_device_base の型（button_device など）から、door_tag を持つオブジェクトを探す。
findcreativeobjectswithtag_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        for (Object : Button.FindCreativeObjectsWithTag(door_tag)):
            Print("見つけた")
```
