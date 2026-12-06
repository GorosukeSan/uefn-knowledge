# map_texture_source

> Summary: Map image taken from a texture.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a texture.
map_texture_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Image` | `Image<native><public>:texture` | Texture to show as the map. |

## Behavior in the editor
(Unverified)
