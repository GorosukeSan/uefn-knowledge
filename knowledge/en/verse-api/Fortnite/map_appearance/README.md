# map_appearance

> Summary: Complete appearance of the map. The winning layer supplies all of it.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Zoom` | `Zoom<native><public>:map_zoom = external {}` | How zoomed in the minimap is. |
| `Shape` | `Shape<native><public>:map_shape = external {}` | Shape of the minimap panel. |
| `RotationMode` | `RotationMode<native><public>:map_rotation_mode = external {}` | Whether the minimap rotates with the player. |
| `Opacity` | `Opacity<native><public>:float = external {}` | Opacity of the map. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` opacity is ignored when se |
| `ShowInfoPanel` | `ShowInfoPanel<native><public>:logic = external {}` | Whether the game info panel on the full screen map is shown. |
| `WalkingOpacity` | `WalkingOpacity<native><public>:?float = external {}` | Opacity of the map while the character is moving. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-I |
| `MaskedMaterial` | `MaskedMaterial<native><public>:?material = external {}` | Material masking the map image. Unset applies no mask. The live capture ignores it. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `set Appearance with Opacity 2, -1, NaN and Zoom Factor 0, NaN, 2 → read back. Values of the default Appearance` → `default zoom=fixed(5.000000) op=1.000000 info=1 | op2=2.000000 | op-1=-1.000000 | opNaN=-1.000000 zoom=fixed(2.000000) | zoom0: fixed(2.000000) op=-1.000000 | zoomNaN: fixed(2.000000) op=-1.000000 | zoom3: fixed(3.000000) op=0.500000`
- Verified (v44.00, in the editor; read back and the screen): on-screen effect: the captured area changes with Zoom 1, 5, 10 and full_frame. Opacity 0.3 is translucent, 5 is the same as 1, and -1 disappears. Read-back values are not clamped.
- Partially verified (v44.00, in the editor): Circular for Shape and On for RotationMode made no difference on the minimap screen (visual check only).
- Partially verified (v44.00, in the editor): MaskedMaterial overlaps a texture map and was ignored on a map_capture_source map (visual check only).
- Partially verified (v44.00, in the editor): `Show each field of map_appearance and each kind of map_source for 14 seconds and record (with a timetable)` → `steps=2 addErrors=0`
- Partially verified (v44.00, in the editor): the minimap while running with WalkingOpacity 0.1 looked as opaque as when unset (visual check only). The difference on the full map was not checked.
