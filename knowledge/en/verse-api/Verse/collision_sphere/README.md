# collision_sphere

> Summary: A sphere to pass to collision queries. It checks "within this radius" regardless of direction.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it for anything decided by distance from a center, such as a blast or a pickup range. Passed to [FindSweepHits](../entity/FindSweepHits.md), it also checks the path of a thick projectile.

## How to use it
```verse
# Within 3 m
Entity.FindOverlapHits(Entity.GetGlobalTransform(), collision_sphere{Radius := 300.0})

# What a projectile of radius 20 cm hits on its way 10 m forward
Entity.FindSweepHits(vector3{Forward := 1000.0}, Start, collision_sphere{Radius := 20.0})
```

If you check a projectile with [collision_point](../collision_point/README.md), it can slip past things it visibly touches. A sphere with the visible radius reduces the mismatch.

## Behavior and notes
- Without `Radius` it is 50 cm (v44.00).
- Anything touching the edge is included, not only things fully inside. To decide by center, filter by the distance to the target's position.
- Creating one does not make a wall or floor ([collision rules](../../../uefn/02_SceneGraphDesign/MeshCollision.md)).

## Declaration
```verse
# A collision sphere.
collision_sphere<native><public> := class(collision_element):
    # The radius of the sphere
    var Radius<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Radius` | `float` | Radius (cm, default 50). |

## Related
- [A sample that collects people in range](../entity/FindOverlapHits.md)
- [collision_box](../collision_box/README.md)
