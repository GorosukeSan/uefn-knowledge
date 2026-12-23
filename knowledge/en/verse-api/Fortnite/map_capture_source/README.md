# map_capture_source

> Summary: Map image rendered live from the world.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image rendered live from the world.
map_capture_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): the top-down view appeared on the minimap. Placed devices and time-of-day lighting are captured too, and places with no ground are black (visual check only).
