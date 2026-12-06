# Map.RemoveMapLayer

> Summary: Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
(Entity:entity).RemoveMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, remove_map_layer_error)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- Extension function: call `X.RemoveMapLayer(...)` on a value of `entity`

## Behavior in the editor
(Unverified)
