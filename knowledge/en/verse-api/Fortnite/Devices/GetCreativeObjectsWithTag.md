# Devices.GetCreativeObjectsWithTag

> Summary: DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing all creative objects which have been marked with the specified `Tag`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing all creative objects which have been marked with the specified `Tag`.
GetCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:[]creative_object_interface
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}`: deprecated

## Behavior in the editor
- Verified (v44.00, in the editor; the counts before adding, after adding and after removing agree with the count of FindCreativeObjectsWithTag): `No tags → AddTag(A) to the test device → GetCreativeObjectsWithTag, GetCreativeObjectsWithTags (required A / required A, excluded A / required A and B), number of FindCreativeObjectsWithTag → RemoveTag → number` → `before=0 added tag=1 tags=1 exclude=0 aAndB=0 find=1 | removed=1 tag=0`

## Notes
- Deprecated. Use `FindCreativeObjectsWithTag`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

door_tag := class(tag){}

# タグを持つオブジェクトを配列で返す（非推奨。FindCreativeObjectsWithTag を使う）。
getcreativeobjectswithtag_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Objects := GetCreativeObjectsWithTag(door_tag{})
        Print("door_tag のオブジェクト: {Objects.Length} 個")
```
