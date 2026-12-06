# Devices.GetCreativeObjectsWithTag

> Summary: DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing all creative objects which have been marked with the specified `Tag`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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

## Notes
- Deprecated. Use `FindCreativeObjectsWithTag`
