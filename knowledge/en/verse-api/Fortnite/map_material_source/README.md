# map_material_source

> Summary: Map image taken from a material.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI/Map`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Material` | `Material<native><public>:material` | Material to show as the map. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): the color of a UI material appeared as is, and the translucent part showed what is behind. A material with parameters is created as `M_Map{}` and passed (visual check only).
