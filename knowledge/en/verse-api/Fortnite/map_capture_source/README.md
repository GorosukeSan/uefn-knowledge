# map_capture_source
> Summary: Uses a live view of the world from above as the map. No picture needed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
Put it into `View` of a [map_layer](../map_layer/README.md) with a center and side length.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/SpatialMath }

# Shows an area 120 m on each side
MakeArenaView(ArenaCenter:vector3):map_source =
    map_capture_source{Center := ArenaCenter, Width := 12000.0}
```

It shows the scenery as it is: placed devices and the light of the time of day appear, and places without ground are black (v44.00). At night or under a roof the map becomes hard to read; show a picture with [map_texture_source](../map_texture_source/README.md) instead.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image rendered live from the world.
map_capture_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
