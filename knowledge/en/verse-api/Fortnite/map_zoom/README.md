# map_zoom

> Summary: Base for the ways of expressing zoom.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the ways of expressing zoom.
map_zoom<native><public> := class<abstract><computes><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: the Zoom of the layer's default Appearance was map_zoom_fixed (Factor 5).
