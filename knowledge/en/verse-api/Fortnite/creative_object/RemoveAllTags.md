# creative_object.RemoveAllTags

> Summary: Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
- Partially verified (v44.00, in the editor): on a derived creative_device (the test device itself), `AddTag a ×2, b → RemoveAllTags[probe_tag_a] → ContainsTag a / b → clean up` → `removed=1 afterA=0 afterB=1` (not verified on creative_object itself)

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
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.AddTag(door_tag{})
        Prop.AddTag(door_tag{})
        if (Prop.RemoveAllTags[door_tag]):
            Print("door_tag をすべて外した")
        else:
            Print("外すタグが無かった")
```
