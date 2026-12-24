# map_zoom_fixed
> Summary: Zooms the minimap by a fixed factor. Larger numbers show a smaller area, enlarged.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
A factor of 1 shows almost the whole area given in the [map_source](../map_source/README.md). The default is 5, and 10 looked twice as large as that (v44.00). The factor is relative to that area, so changing `Width` changes the view too.

With 0, a negative number or `NaN`, the entire [map_appearance](../map_appearance/README.md) is ignored, not only the zoom. If the number comes from a slider, set a lower limit.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom by an explicit multiplier. A larger number means a higher level of zoom.
map_zoom_fixed<native><public> := class<concrete><computes><final>(map_zoom):
    @available {MinUploadedAtFNVersion := 4400}
    # Zoom multiplier. Must be greater than `0.0`. An appearance with a `NaN`, `Inf`, `-Inf`, zero or negative factor is ignored when set on a layer.
    Factor<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Factor` | `float` | Zoom factor, greater than 0. |
