# map_rotation_mode

> Summary: Whether the minimap rotates with the player.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_rotation_mode")
# Whether the minimap rotates with the player.
map_rotation_mode<native><public> := enum<open>:
    # Leaves the rotation to the player setting.
    Default
    # The minimap rotates to match the player's facing direction.
    On
    # The minimap keeps a fixed orientation.
    Off
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): comparing On / Off with the player turned to yaw 90, the map did not rotate and only the arrow did (visual check only).
