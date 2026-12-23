# collision_element

> Summary: Base class for collision_volumes that consist of a single volume with a single collision_profile and collision_material for the whole volume. This covers most volume types used in queries and physics, except compound types like a mesh. A query will always return an element rather than a general volume. For example when colliding with a mesh, the element will be a collision_triangle, which is a collision_element and has a single material, rather than a collision_triangle_mesh, which is not an element and has a material palette.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Base class for collision_volumes that consist of a single volume with a single collision_profile and collision_material for the whole volume. This covers most volume types used in queries and physics, except compound types like a mesh. A query will always return an element rather than a general volume. For example when colliding with a mesh, the element will be a collision_triangle, which is a collision_element and has a single material, rather than a collision_triangle_mesh, which is not an element and has a material palette.
collision_element<native><public> := class<abstract>(collision_volume):
    # The collision_profile for this volume.
    var CollisionProfile<public>:collision_profile = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CollisionProfile` | `var CollisionProfile<public>:collision_profile = external {}` | The collision_profile for this volume. |

## Behavior in the editor
- Verified (v44.10, in the editor): just creating and placing it, people cannot stand on it and it is not a wall. Use it as a shape to pass to `FindOverlapHits` / `FindSweepHits`. Rewriting `TargetVolume` obtained from a hit result does not change the original mesh (→ MeshCollision)
- Partially verified (v44.00, in the editor): `At the center of a cube, FindOverlapHits with a sphere whose CollisionProfile is IgnoreAll / OverlapAll` → `ignoreAll hits=1 overlapAll hits=1`
- Partially verified (v44.00, in the editor): `A different shape and profile: collision_box instead of a sphere, FindOverlapHits at the center of the cube with DynamicIgnoreAll / StationaryBlockAll / StationaryOverlapAll. Place a distant position as a control` → `box at cube center: DynamicIgnoreAll=1 StationaryBlockAll=1 StationaryOverlapAll=1 | control, box 500 above: IgnoreAll=0 OverlapAll=0`
- Partially verified (v44.00, in the editor): `Another query: does an IgnoreAll sphere also hit with FindSweepHits? Compare with a sphere with Queryable := false (also FindOverlapHits)` → `sweep through cube: IgnoreAll=1 BlockAll=1 IgnoreAll+Queryable=false=1 | overlap at center: IgnoreAll=1 Queryable=false=1`

## Specification
- Following the digest description, a `Ignore` pair should not be detected by queries, but in UEFN editor records, spheres and boxes with `CollisionProfile` set to `IgnoreAll` still returned 1 each of `FindOverlapHits` and `FindSweepHits` (the same as `OverlapAll`; also 1 with `Queryable := false`). Queries do not exclude by `IgnoreAll`.

## Notes
- With FindOverlapHits, the overlap is still returned even when the sphere's CollisionProfile is set to IgnoreAll (the same 1 result as OverlapAll).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 当たった体積が球なら半径を返す
RadiusOf(Hit:overlap_hit):float =
    if (S := collision_sphere[Hit.TargetVolume]) then S.Radius else -1.0
```
