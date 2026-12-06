# Map.GetMapLayers

> Summary: Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
(Entity:entity).GetMapLayers<native><public>()<reads>:[]map_layer(has_map_member_info)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- Extension function: call `X.GetMapLayers(...)` on a value of `entity`

## Behavior in the editor
(Unverified)
