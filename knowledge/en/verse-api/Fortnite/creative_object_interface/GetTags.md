# creative_object_interface.GetTags

> Summary: Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
@deprecated {Message := "Use the `has_tags` interface on the creative object instead of `GetTags`."}
# Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`.
(CreativeObject:creative_object_interface).GetTags<native><public>()<transacts>:tag_view
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use the `has_tags` interface on the creative object instead of `GetTags`."}`: deprecated
- Extension function: call `X.GetTags(...)` on a value of `creative_object_interface`

## Notes
- Deprecated. Use the `has_tags` interface of the creative object
