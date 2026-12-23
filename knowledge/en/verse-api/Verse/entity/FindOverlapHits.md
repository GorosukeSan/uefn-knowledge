# entity.FindOverlapHits

> Summary: Find all objects in the scene that currently overlap this entity.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# /Verse.org/SceneGraph
# Find all objects in the scene that currently overlap this entity.
(Entity:entity).FindOverlapHits<public>()<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap this entity if it were placed at GlobalTransform.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap Volume if they were placed at GlobalTransform.
# NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(overlap_hit) = external {}
```

## Arguments and return values
| Form | Arguments | What is overlapped |
|---|---|---|
| ① `()` | None | The entity's mesh at its current position |
| ② `(GlobalTransform)` | The world transform assumed for the placement | Uses the entity's mesh at that position (without actually moving it) |
| ③ `(GlobalTransform, Volume)` | Position and `collision_volume` (`collision_sphere` / `collision_box` / `collision_capsule` / `collision_point`, etc.) | Only the volume passed |
- Return value: `generator(overlap_hit)`. Iterate with `for`. One item per overlapping pair.

## Failures and effects
- `<transacts>`. It does not fail (empty if there are 0 results).

## Behavior in the editor
(v43.12)
| Case | Form | Result |
|---|---|---|
| Overlap | ① `A.FindOverlapHits()` on overlapping cubes A and B | 1 item (B). A itself is not returned. `SourceComponent` = A's mesh, and the Source / Target handles point to A / B |
| Overlapping position | ② `A.FindOverlapHits(Transform)` (a position overlapping B) | 1 result (B). Source = A's mesh; A itself is not returned |
| — | ③ `A.FindOverlapHits(Transform, collision_sphere{Radius := 30.0})` (where A and B overlap) | 2 hits (B and **A itself**). `SourceComponent` is false, `SourceMeshHandle.GetComponent[]` fails, and `SourceMeshHandle.GetEntity[]` is the **simulation entity**. The same whether called from B or from the simulation entity |
| Child overlap | ② A parent P with a mesh, moved to where only the child overlaps (the parent's mesh does not overlap the target) | 0 results. The child entity's mesh is not used |
- Partially verified (v44.00, in the editor): `A.FindOverlapHits() on cubes A and B overlapped with an offset of 50` → `hits=4 hitOther=true withSourceComponent=4`
- Partially verified (v44.00, in the editor): `FindOverlapHits(transform) when A is placed far away (Up+5000)` → `hits=0 hitOther=false withSourceComponent=0`
- Partially verified (v44.00, in the editor): `Place a collision_sphere of radius 10 at the center of B and FindOverlapHits(transform, volume)` → `hits=9 hitOther=true withSourceComponent=0`
- Partially verified (v44.00, in the editor): `FindOverlapHits() of the character entity itself (no volume; the Source side handle)` → `charEntity.FindOverlapHits() n=0 `
- Partially verified (v44.00, in the editor): `FindOverlapHits() / FindSweepHits(300 down) of the player (agent) entity` → `playerEntity overlap=0 sweepDown=0`
- Verified (v44.00, in the editor; whether they overlap as determined by center distance agrees at 4 distances): `Compare FindOverlapHits for two meshes (100 cm cubes) with the overlap expected from the distance between centres` → `d50.000000:1 d90.000000:1 d110.000000:0 d300.000000:0 `

## Notes
- ③ "only decides the field", so to exclude yourself, remove yourself (`GetEntity[]` / `TargetComponent.Entity`) from the result.
- ② used only the entity's own mesh and not the meshes of child entities (v43.12, in the editor). ① is probably the same (unverified for ①). This does not match the "compound inputs (like an entity hierarchy)" comment of `overlap_hit`. To test with multiple meshes, call it once for each entity that has a mesh.
- Floors are also returned as overlaps. Sweep is better suited to checking a destination.
- Targets are Scene Graph entities and creative_prop. A StaticMesh actor placed in the level is not returned (`UEFN\Knowhow\Knowledge\02_SceneGraphDesign\SceneGraphApiConstraints.md`).

## Example
```verse
# 自分のメッシュと重なっている相手の entity を集める
GetOverlappingEntities(Source:entity)<transacts>:[]entity =
    for (Hit : Source.FindOverlapHits(), Other := Hit.TargetMeshHandle.GetEntity[]):
        Other
```
