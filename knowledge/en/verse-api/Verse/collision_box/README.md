# collision_box

> Summary: An axis-aligned collision box.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An axis-aligned collision box.
collision_box<native><public> := class(collision_element):
    var Extents<public>:(/Verse.org/SpatialMath:)vector3
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Extents` | `var Extents<public>:(/Verse.org/SpatialMath:)vector3` |  |

## Behavior in the editor
- Verified (v44.10, in the editor): just creating and placing it, people cannot stand on it and it is not a wall. Use it as a shape to pass to `FindOverlapHits` / `FindSweepHits`. Rewriting `TargetVolume` obtained from a hit result does not change the original mesh (→ MeshCollision)
- Partially verified (v44.00, in the editor): `From the edge of B (center F+50, width 100), a box at F+150 with Extents.Forward 60 / 40 (half size or full size?)` → `e60=hits=8 hitOther=true withSourceComponent=0 e40=hits=3 hitOther=false withSourceComponent=0`

## Specification
- The only field is `Extents` (`vector3`). It is "half the size of the box", and the full size is twice Extents (UEFN editor record: a box with Extents.Forward 60 returned 8 results and one with 40 returned 3 = it works as a half length).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Count(E:entity):int =
    var N:int = 0
    Box := collision_box{Extents := vector3{Forward := 100.0, Left := 100.0, Up := 100.0}}
    for (Hit : E.FindOverlapHits(transform{}, Box)):
        set N += 1
    N
```
