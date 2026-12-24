# remove_map_layer_error

> Summary: The error you get when the map you tried to remove with `RemoveMapLayer` is not registered.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## How to use it
`RemoveMapLayer` returns `result(void, remove_map_layer_error)`. You get this error when you pass a `map_layer` that was never registered, or one that has already been removed.

Either way the map is not registered, so cleanup code can safely ignore the error.

```verse
# Inside OnEndSimulation of a component. ActiveLayer is a ?map_layer that holds the map you registered
if (Layer := ActiveLayer?):
    Entity.RemoveMapLayer(Layer)
set ActiveLayer = false
```

All registered maps are dropped when the round ends. If you see this error, also check that you are not removing a `map_layer` from the previous round.

The sample on [map_layer](../map_layer/README.md) shows everything from registration to cleanup.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Error returned when a layer cannot be removed.
remove_map_layer_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Related
- [add_map_layer_error](../add_map_layer_error/README.md)
- [Map (the registration functions)](../Map/README.md)
