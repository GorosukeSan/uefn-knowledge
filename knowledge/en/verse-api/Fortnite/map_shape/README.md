# map_shape

> Summary: Shape of the minimap panel.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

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

## Behavior in the editor
- v44.00: with Square and Circular, the minimap screen showed the same square (visual check only).
