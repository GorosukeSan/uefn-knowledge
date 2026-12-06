# map_material_source

> Summary: Map image taken from a material.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a material.
map_material_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Material` | `Material<native><public>:material` | Material to show as the map. |

## Behavior in the editor
(Unverified)
