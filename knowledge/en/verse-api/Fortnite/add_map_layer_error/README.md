# add_map_layer_error

> Summary: Error returned when a layer cannot be added.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Error returned when a layer cannot be added.
add_map_layer_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; return value and the number of GetMapLayers): what is returned is for an entity that is not in the world or a registered layer.
