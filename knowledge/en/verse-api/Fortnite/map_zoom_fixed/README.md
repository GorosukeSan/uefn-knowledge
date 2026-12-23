# map_zoom_fixed

> Summary: Zoom by an explicit multiplier. A larger number means a higher level of zoom.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom by an explicit multiplier. A larger number means a higher level of zoom.
map_zoom_fixed<native><public> := class<concrete><computes><final>(map_zoom):
    @available {MinUploadedAtFNVersion := 4400}
    # Zoom multiplier. Must be greater than `0.0`. An appearance with a `NaN`, `Inf`, `-Inf`, zero or negative factor is ignored when set on a layer.
    Factor<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Factor` | `Factor<native><public>:float = external {}` | Zoom multiplier. Must be greater than `0.0`. An appearance with a `NaN`, `Inf`, `-Inf`, zero or negative factor is ignored when set on a layer. |

## Behavior in the editor
- Verified (v44.00, in the editor; read back and the screen): Factor 1 shows almost the whole captured area, 5 is the default, and 10 appeared at twice the size of 5. 0 and NaN make the whole Appearance ignored when set on a layer.
