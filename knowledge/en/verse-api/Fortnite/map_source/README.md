# map_source
> Summary: The base type for what a map shows and which area it covers.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
You create one of these three and put it into `View` of a [map_layer](../map_layer/README.md).

| Type | Shows | Good for |
| --- | --- | --- |
| [map_capture_source](../map_capture_source/README.md) | The current world seen from above | Islands whose buildings change, or saving work |
| [map_texture_source](../map_texture_source/README.md) | An image you made | Hand-drawn maps, dark caves |
| [map_material_source](../map_material_source/README.md) | A material | Animated or translucent maps |

All have `Center` and `Width`, which say where in the world the picture lies. If they are off, the arrow of the player appears in the wrong place on the picture.

With a `Width` of 0 or less, or a `NaN` from a calculation, the setting is ignored and the old map stays (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the places a map image can come from, and the area it covers.
map_source<native><public> := class<abstract><epic_internal>:
    @available {MinUploadedAtFNVersion := 4400}
    # Center of the area in world space. A view with a `NaN`, `Inf` or `-Inf` component in its center is ignored when set on a layer.
    Center<native><public>:(/Verse.org/SpatialMath:)vector3

    @available {MinUploadedAtFNVersion := 4400}
    # Length and width (in centimeters) of the square area the map covers. Must be greater than `0.0`. A view with a `NaN`, `Inf`, `-Inf`, zero or negative width is ignored when set on a layer.
    Width<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Center` | `(/Verse.org/SpatialMath:)vector3` | Center of the area, in world space. |
| `Width` | `float` | Side length of the square area (cm). |
