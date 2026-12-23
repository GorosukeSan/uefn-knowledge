# collision_capsule

> Summary: A collision capsule aligned along the Z axis.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision capsule aligned along the Z axis.
collision_capsule<native><public> := class(collision_element):
    # The radius of the capsule
    var Radius<public>:float = external {}

    # The length of the capsule's cylindrical section (distance between the two end cap centers)
    var Length<public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the capsule |
| `Length` | `var Length<public>:float = external {}` | The length of the capsule's cylindrical section (distance between the two end cap centers) |

## Behavior in the editor
- Verified (v44.10, in the editor): just creating and placing it, people cannot stand on it and it is not a wall. Use it as a shape to pass to `FindOverlapHits` / `FindSweepHits`. Rewriting `TargetVolume` obtained from a hit result does not change the original mesh (→ MeshCollision)
- Partially verified (v44.00, in the editor): `Defaults of collision_capsule{} and capsules of Length 400 / 100 placed 200 above B` → `default=(R=50.000000,L=100.000000) tall=hits=15 hitOther=true withSourceComponent=0 short=hits=0 hitOther=false withSourceComponent=0`

## Specification
- The fields are `Radius` (default 50.0) and `Length` (default 100.0). UEFN editor record: `default=(R=50.000000,L=100.000000)`.
- UEFN editor record: a capsule of Length 400 placed 200 above B gave 15 results and Length 100 gave 0 (the longer the cylinder part, the farther it reaches).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

TotalHeight(C:collision_capsule):float =
    C.Length + 2.0 * C.Radius
```
