# map_zoom
> Summary: The base type for how the minimap is zoomed: by a factor, or to fit everything.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
You cannot create it directly. Put one of these into `Zoom` of [map_appearance](../map_appearance/README.md).

- [map_zoom_fixed](../map_zoom_fixed/README.md): a factor you choose, to show the surroundings enlarged
- [map_zoom_full_frame](../map_zoom_full_frame/README.md): fits the whole map into the panel, good for small arenas

Without a setting it is a `map_zoom_fixed` with a factor of 5 (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the ways of expressing zoom.
map_zoom<native><public> := class<abstract><computes><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
