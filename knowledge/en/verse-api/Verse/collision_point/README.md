# collision_point

> Summary: A collision point.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision point.
collision_point<native><public> := class<concrete>(collision_element):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `FindOverlapHits with a collision_point placed inside and outside B` → `inside=hits=10 hitOther=true withSourceComponent=0 outside=hits=0 hitOther=false withSourceComponent=0`

## Specification
- UEFN editor record: with the point inside B, 10 results; outside, 0. Even without volume you can check "whether the point is inside the other".

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 位置 P に重なっているものの数
CountAt(E:entity, P:vector3):int =
    var N:int = 0
    for (Hit : E.FindOverlapHits(transform{Translation := P}, collision_point{})):
        set N += 1
    N
```
