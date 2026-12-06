# map_appearance

> Summary: Complete appearance of the map. The winning layer supplies all of it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Complete appearance of the map. The winning layer supplies all of it.
map_appearance<native><public> := struct<concrete><computes>:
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
(Unverified)
