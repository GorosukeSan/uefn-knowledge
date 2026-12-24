# collision_point

> Summary: A point with no size to pass to collision queries. Swept along a line, it works as a raycast.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Pass it to [FindSweepHits](../entity/FindSweepHits.md) to check along a line, such as whether there is a clear view or where the floor is. It has no size to set, so just write `collision_point{}`.

## How to use it
This checks whether something blocks the line from a guard to its target.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Succeeds when nothing is in the way
CanSee<public>(Guard:entity, Target:entity)<transacts><decides>:void =
    Eye := Guard.GetGlobalTransform().Translation
    ToTarget := Target.GetGlobalTransform().Translation - Eye
    Obstacles := for:
        Hit : Guard.FindSweepHits(ToTarget, transform{Translation := Eye}, collision_point{})
        Other := Hit.TargetMeshHandle.GetEntity[]
        Other <> Guard
        Other <> Target
    do:
        Other
    Obstacles.Length = 0
```

## Behavior and notes
- The displacement is the difference from the start, not the destination.
- When the target is a character, an item in its hand is hit as an entity of its own, so this sample counts it as something in the way. See [Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md) for how to leave it out.
- With `FindOverlapHits` it checks whether that point is inside something. In v44.00 a point inside a box was found and a point outside gave no results.
- It can be too thin. If a guard "sees" through tiny gaps, use a small [collision_sphere](../collision_sphere/README.md) instead.

## Declaration
```verse
# A collision point.
collision_point<native><public> := class<concrete>(collision_element):
```

## Related
- [Casting a ray](../../../uefn/02_SceneGraphDesign/Raycast.md)
- [Building an enemy's sight](../../../uefn/02_SceneGraphDesign/CustomNpcPerception.md)
