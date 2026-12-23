# entity.FindSweepHits

> Summary: Find objects in the scene that would intersect this entity if it were swept from its location along the Displacement vector.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# /Verse.org/SceneGraph
# Find objects in the scene that would intersect this entity if it were swept from its location along the Displacement vector.
# Returns the first object interacting as collision_interaction.Block, and all objects interacting as collision_interaction.Overlap
# encountered before the first block. Hits are sorted by hit distance, so the blocking hit will be last.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3)<transacts>:generator(sweep_hit) = external {}

# 同上（GlobalTransform から動かす）
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(sweep_hit) = external {}

# Find all objects in the scene that would intersect Volume if they were swept from GlobalTransform along the Displacement vector
# Hits are sorted by hit distance. NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(sweep_hit) = external {}
```

## Arguments and return values
| Form | What moves | Returned range |
|---|---|---|
| ① `(Displacement)` | The entity's mesh from its current position | The first blocking hit (1 result) and the Overlap just before it |
| ② `(Displacement, StartGlobalTransform)` | The entity's mesh from a specified position | Same as above |
| ③ `(Displacement, StartGlobalTransform, Volume)` | Only the volume you pass | Everything hit along the path (the digest does not say "up to the first block") |
- `Displacement` is the movement amount in world space (cm, LUF).
- Return value: `generator(sweep_hit)`. Nearest first.

## Failures and effects
- `<transacts>`. It does not fail.

## Behavior in the editor
(v43.12)
| Case | Situation | Result |
|---|---|---|
| Overlapping at start | ① From B (already overlapping A) toward C, 500 ahead | 2 hits: A (distance 0, overlapping from the start) and C (distance 250). Source handle = B, Target handle = the mesh and entity of A / C |
| Straight line | ① Toward Y1 and Y2 lined up in a straight line (not overlapping at first) | **1 result** (the nearer Y1, distance 200). The farther Y2 is not returned |
| Same line | ③ `collision_point` along the same line | **2 items** (Y1 at distance 150, Y2 at distance 450) |
| Point | ③ from above to C with a point | 1 result. `SourceComponent` is false, `SourceMeshHandle.GetComponent[]` fails, and `GetEntity[]` is not the entity that was called (it should be a simulation entity, as in the same case for Overlap; whether it matches the simulation entity in Sweep is unverified) |
| Descendant | ① From a parent P with a mesh, with a child Q ahead | Hits the child Q (distance 50). Your own descendants are not excluded as targets |
| Parent without mesh | ① From a parent PE without a mesh (the child CQ has the mesh) | 0 results. The child's mesh is not used as the Source |
| Child only hit | ① A layout where the parent P's mesh is not hit, only the child's mesh is (Overlap of ② in the same layout also gives 0 items) | 0 items |
| Point from above | ③ with a point, from above the character downward | 2 results: the character (a non-mesh component) and the thing below it (a non-mesh component of another entity; it seems to be the player's spawn pad, but this is unverified) |
| Target side | The target's `Queryable = false` | No hit |
| Target side | The other side's `Disable()` | Does not hit. Hits with `Collidable = false` |
- Partially verified (v44.00, in the editor): `FindSweepHits(300 down) of the character entity itself (no volume; the Source side handle)` → `charEntity.FindSweepHits(down300) n=0 `
- Partially verified (v44.00, in the editor): `Place a 0.2x cube 300 ahead and Sweep toward the character without volume` → `cubeSweep: [other comp=fail targetComp=transform@other vol=element(other) at=(-82,-95,232)][src=cube][other comp=fail targetComp=transform@other vol=element(other) at=(-111,-103,143)][src=cube]`

## Notes
- ① and ② "stop at the first block". If you want everything behind it too (a piercing bullet, etc.), check with the volume or point of ③.
- A target that already overlaps from the start is returned with distance 0. When doing push-out checks in your own movement, decide in advance how to handle distance 0.
- ① and ② move only the entity's own mesh. The meshes of child entities are not used. On the other hand, your own children can be hit as targets.
- ③ can also hit the calling entity itself (same reasoning as Overlap).
- `mesh_component.Disable()` (disables the component. It was removed not only from drawing but also from collision queries). Make an invisible but solid wall with `Visible = false` (existing know-how; the behavior of `Visible` was not checked here).
- The release note statement that the result in the same frame right after moving a placed entity reflects the new position is still unverified in v43.10.

## Example
```verse
# 点の Sweep でレイキャストの代わりにする（最初のブロック以外も返る点に注意）
RaycastDown(Context:entity, From:vector3, Length:float)<transacts>:?entity =
    var Result:?entity = false
    Start := transform:
        Translation := From
        Rotation := IdentityRotation()
        Scale := vector3{Left := 1.0, Up := 1.0, Forward := 1.0}
    for (Hit : Context.FindSweepHits(vector3{Up := -Length}, Start, collision_point{})):
        if (not Result?, Other := Hit.TargetMeshHandle.GetEntity[]):
            set Result = option{Other}
    Result
```
(This form is Build-verified (v43.10). It was not run. Because a volume is passed, `Context` itself can also be hit)
