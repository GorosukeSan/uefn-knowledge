# Devices.GetCreativeObjectsWithTags

> Summary: DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing creative objects which have tag(s) matching the specified `SearchCriteria`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing creative objects which have tag(s) matching the specified `SearchCriteria`.
GetCreativeObjectsWithTags<native><public>(SearchCriteria:tag_search_criteria)<transacts>:[]creative_object_interface
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `No tags → AddTag(A) to the test device → GetCreativeObjectsWithTag, GetCreativeObjectsWithTags (required A / required A, excluded A / required A and B), number of FindCreativeObjectsWithTag → RemoveTag → number` → `before=0 added tag=1 tags=1 exclude=0 aAndB=0 find=1 | removed=1 tag=0`

## Notes
- Deprecated. Use `FindCreativeObjectsWithTag`
