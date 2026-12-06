# collision_box

> Summary: An axis-aligned collision box.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An axis-aligned collision box.
collision_box<native><public> := class(collision_element):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Extents` | `var Extents<public>:(/Verse.org/SpatialMath:)vector3` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `From the edge of B (center F+50, width 100), a box at F+150 with Extents.Forward 60 / 40 (half size or full size?)` → `e60=hits=8 hitOther=true withSourceComponent=0 e40=hits=3 hitOther=false withSourceComponent=0`
