# map_shape
> Summary: Chooses the shape of the minimap panel. Goes into `Shape` of [map_appearance](../map_appearance/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
In a v44.00 session the minimap stayed square with `Circular` and looked the same as with `Square`. If your screen needs a round map, you can cut a texture map with `MaskedMaterial` of [map_appearance](../map_appearance/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_shape")
# Shape of the minimap panel.
map_shape<native><public> := enum<open>:
    # Leaves the shape to the player setting.
    Default
    # Square panel.
    Square
    # Circular panel.
    Circular
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Values
| Value | Description |
| --- | --- |
| `Default` | Follows the player's setting. |
| `Square` | Square. |
| `Circular` | Circle. |
