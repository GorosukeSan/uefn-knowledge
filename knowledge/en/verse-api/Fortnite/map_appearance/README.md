# map_appearance
> Summary: How a map looks: zoom, shape, rotation and opacity.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
Write only what you want to change and put it into `Appearance` of a [map_layer](../map_layer/README.md). Everything else keeps its default.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }

# Zooms to a factor of 2 and makes the map a little fainter
ShowFaintMap(Layer:map_layer(has_map_member_info)):void =
    set Layer.Appearance = map_appearance:
        Zoom := map_zoom_fixed{Factor := 2.0}
        Opacity := 0.6
```

Items are not merged; the whole value is replaced. To change only the zoom and keep the opacity, copy it with `Opacity := Layer.Appearance.Opacity`.

For a different look for one player, set `Appearance` in that player's member info (`has_map_member_info`).

## Behavior and notes
- An `Opacity` below 0 hides the map and one above 1 looks the same as 1. Reading it back returns the number before limiting (v44.00).
- With a zoom factor of 0 or less, or an opacity of `NaN`, the whole appearance is ignored.
- With `Shape` set to `Circular`, the minimap stayed square in v44.00. With `RotationMode` set to `On`, only the arrow turned, not the map. Check the real display before you design a screen around a round or rotating map.
- With `WalkingOpacity` set to 0.1, the minimap in v44.00 looked no fainter while running.
- `MaskedMaterial` cuts out texture maps. It has no effect on maps that show the world live.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Complete appearance of the map. The winning layer supplies all of it.
map_appearance<native><public> := struct<concrete><computes>:
    @available {MinUploadedAtFNVersion := 4400}
    # How zoomed in the minimap is.
    Zoom<native><public>:map_zoom = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Shape of the minimap panel.
    Shape<native><public>:map_shape = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Whether the minimap rotates with the player.
    RotationMode<native><public>:map_rotation_mode = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Opacity of the map. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` opacity is ignored when set on a layer.
    Opacity<native><public>:float = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Whether the game info panel on the full screen map is shown.
    ShowInfoPanel<native><public>:logic = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Opacity of the map while the character is moving. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` walking opacity is ignored when set on a layer. Unset keeps the default opacity.
    WalkingOpacity<native><public>:?float = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Material masking the map image. Unset applies no mask. The live capture ignores it.
    MaskedMaterial<native><public>:?material = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Zoom` | `map_zoom` | Zoom. Defaults to a factor of 5 ([map_zoom_fixed](../map_zoom_fixed/README.md)). |
| `Shape` | `map_shape` | Shape of the minimap ([map_shape](../map_shape/README.md)). |
| `RotationMode` | `map_rotation_mode` | Whether it rotates with the player ([map_rotation_mode](../map_rotation_mode/README.md)). |
| `Opacity` | `float` | Opacity, 0 to 1. |
| `ShowInfoPanel` | `logic` | Whether the full map shows the game info panel. |
| `WalkingOpacity` | `?float` | Opacity while moving. `false` keeps the usual one. |
| `MaskedMaterial` | `?material` | Material that masks the map. |
