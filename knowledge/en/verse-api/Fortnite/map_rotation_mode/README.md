# map_rotation_mode
> Summary: Chooses whether the minimap rotates with the player. Goes into `RotationMode` of [map_appearance](../map_appearance/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
Keep `Default` in most cases and respect the player's own setting. Use `Off` only for maps that become unreadable when turned, such as images with text.

In a v44.00 session, `On` did not rotate the map; only the arrow turned. Check the real display before relying on rotation.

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

## Values
| Value | Description |
| --- | --- |
| `Default` | Follows the player's setting. |
| `On` | Rotates with the player. |
| `Off` | Keeps a fixed orientation. |
