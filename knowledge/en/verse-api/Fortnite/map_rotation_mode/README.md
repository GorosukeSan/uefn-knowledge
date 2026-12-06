# map_rotation_mode

> Summary: Whether the minimap rotates with the player.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_rotation_mode")
# Whether the minimap rotates with the player.
map_rotation_mode<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Values
```verse
Default  # Leaves the rotation to the player setting.
On  # The minimap rotates to match the player's facing direction.
Off  # The minimap keeps a fixed orientation.
```

## Behavior in the editor
(Unverified)
