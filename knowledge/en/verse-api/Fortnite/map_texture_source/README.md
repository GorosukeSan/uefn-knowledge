# map_texture_source
> Summary: Uses your own image as the map, for hand-drawn maps or a look different from the real scenery.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
Draw it so that the **top of the image is the +X side** of the world. Colors and orientation are shown unchanged (v44.00).

`Center` and `Width` describe the area the picture represents. Use a square image and decide which world positions its edges stand for before drawing; then the arrow of the player lines up.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/Assets }
using { /Verse.org/SpatialMath }

# Uses an image of an area 120 m on each side as the map
MakeDrawnView(ArenaCenter:vector3, MapImage:texture):map_source =
    map_texture_source{Center := ArenaCenter, Width := 12000.0, Image := MapImage}
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a texture.
map_texture_source<native><public> := class<final>(map_source):
    @available {MinUploadedAtFNVersion := 4400}
    # Texture to show as the map.
    Image<native><public>:texture
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Image` | `texture` | The image to use as the map. |
