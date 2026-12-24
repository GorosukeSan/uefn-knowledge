# map_material_source
> Summary: Uses a material as the map, for maps that move or change color.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
Use a UI material. For a material with parameters, create it from Verse as `M_Map{}` and pass it. Colors appear unchanged and translucent parts let the background through (v44.00).

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/Assets }
using { /Verse.org/SpatialMath }

# Pass a UI material made in the project as MapMaterial, for example M_Map{}
MakeMaterialView(ArenaCenter:vector3, MapMaterial:material):map_source =
    map_material_source{Center := ArenaCenter, Width := 12000.0, Material := MapMaterial}
```

For a single still picture, [map_texture_source](../map_texture_source/README.md) is enough.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a material.
map_material_source<native><public> := class<final>(map_source):
    @available {MinUploadedAtFNVersion := 4400}
    # Material to show as the map.
    Material<native><public>:material
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Material` | `material` | The material to use as the map. |
