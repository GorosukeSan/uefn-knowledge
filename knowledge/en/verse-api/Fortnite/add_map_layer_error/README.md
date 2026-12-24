# add_map_layer_error

> Summary: The error you get when `AddMapLayer` could not register a map.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## How to use it
`AddMapLayer`, which registers a [map_layer](../map_layer/README.md), returns `result(void, add_map_layer_error)`. A failure does not stop your code and the map on screen simply does not change, so you will not notice the cause unless you check the result.

```verse
# Inside a component. Layer is a map_layer you created earlier
Added := Entity.AddMapLayer(Layer)
if (Added.GetError[]):
    Print("Could not register the map")
```

You get this error in one of two cases.

- The entity you called `AddMapLayer` on is not in the world yet
- The same `map_layer` is already registered

The type has no members, so the value does not tell you which one it was. If you keep the registered `map_layer` in a variable and never register it again before removing it, only the entity is left to suspect. To hide a map for a moment, `Disable` and `Enable` are simpler than removing it and adding it back.

The sample on [map_layer](../map_layer/README.md) shows everything from registration to cleanup.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Error returned when a layer cannot be added.
add_map_layer_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Related
- [remove_map_layer_error](../remove_map_layer_error/README.md)
- [Map (the registration functions)](../Map/README.md)
