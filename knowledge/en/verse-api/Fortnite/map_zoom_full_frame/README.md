# map_zoom_full_frame

> Summary: Zoom so the entire map fits the minimap panel.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom so the entire map fits the minimap panel.
map_zoom_full_frame<native><public> := class<concrete><computes><final>(map_zoom):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): the whole captured area fit in the minimap panel (visual check only).
