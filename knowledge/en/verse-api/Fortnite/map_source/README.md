# map_source

> Summary: Base for the places a map image can come from, and the area it covers.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the places a map image can come from, and the area it covers.
map_source<native><public> := class<abstract><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Center` | `Center<native><public>:(/Verse.org/SpatialMath:)vector3` | Center of the area in world space. A view with a `NaN`, `Inf` or `-Inf` component in its center is ignored when set on a layer. |
| `Width` | `Width<native><public>:float = external {}` | Length and width (in centimeters) of the square area the map covers. Must be greater than `0.0`. A view with a `NaN`, `Inf`, `-Inf`, zero or negative width is i |

## Behavior in the editor
(Unverified)
