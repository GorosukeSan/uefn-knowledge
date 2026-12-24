# creative_object.RemoveAllTagsExcept

> Summary: Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
- v44.00: on a derived creative_device (the test device itself), `AddTag a, b, c → RemoveAllTagsExcept[probe_tag_b] → ContainsTag a / b / c → clean up` → `removed=1 a=0 b=1 c=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}
other_tag := class(tag){}

# Removes all tags except those of the given type.
removealltagsexcept_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.AddTag(door_tag{})
        Prop.AddTag(other_tag{})
        if (Prop.RemoveAllTagsExcept[door_tag]):
            Print("Removed everything except door_tag")
        else:
            Print("There were no tags to remove")
```
