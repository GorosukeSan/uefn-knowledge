# map_zoom_full_frame
> Summary: Fits the entire map into the minimap panel.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
Use it for small arenas or single-room games where seeing everything at once is easier to play.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }

FitWholeMap(Layer:map_layer(has_map_member_info)):void =
    set Layer.Appearance = map_appearance{Zoom := map_zoom_full_frame{}}
```

What fits is the area set by `Width` of the [map_source](../map_source/README.md). On a large island everything becomes too small to read; narrow the area or use [map_zoom_fixed](../map_zoom_fixed/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom so the entire map fits the minimap panel.
map_zoom_full_frame<native><public> := class<concrete><computes><final>(map_zoom):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
