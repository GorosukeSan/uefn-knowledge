# collision_sphere

> Summary: A collision sphere.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision sphere.
collision_sphere<native><public> := class(collision_element):
    # The radius of the sphere
    var Radius<public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the sphere |

## Behavior in the editor
- Verified (v44.10, in the editor): just creating and placing it, people cannot stand on it and it is not a wall. Use it as a shape to pass to `FindOverlapHits` / `FindSweepHits`. Rewriting `TargetVolume` obtained from a hit result does not change the original mesh (→ MeshCollision)
- Partially verified (v44.00, in the editor): `Default Radius of collision_sphere{}, and overlap of spheres with radius 1000 / 10 at 1000 above the cube` → `defaultRadius=50.000000 r1000=hits=11 hitOther=true withSourceComponent=0 r10=hits=0 hitOther=false withSourceComponent=0`

## Specification
- UEFN editor record: a sphere placed 1000 above a cube gave 11 results with radius 1000 and 0 with radius 10 (when passed to `FindOverlapHits`). Changing the radius changes whether they overlap.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 半径 30cm の球で、E の位置の重なりを数える
Overlaps(E:entity):int =
    var N:int = 0
    for (Hit : E.FindOverlapHits(E.GetGlobalTransform(), collision_sphere{Radius := 30.0})):
        set N += 1
    N
```
