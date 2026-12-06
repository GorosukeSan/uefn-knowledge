# collision_point

> Summary: A collision point.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision point.
collision_point<native><public> := class<concrete>(collision_element):
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `FindOverlapHits with a collision_point placed inside and outside B` → `inside=hits=10 hitOther=true withSourceComponent=0 outside=hits=0 hitOther=false withSourceComponent=0`
