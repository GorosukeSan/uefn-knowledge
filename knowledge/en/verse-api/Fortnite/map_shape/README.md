# map_shape

> Summary: Shape of the minimap panel.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_shape")
# Shape of the minimap panel.
map_shape<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Values
```verse
Default  # Leaves the shape to the player setting.
Square  # Square panel.
Circular  # Circular panel.
```

## Behavior in the editor
(Unverified)
