# entity_handle.GetEntity

> Summary: entity_handle.GetEntity
> Applies to: UEFN v44.00 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph/entity_handle`

## Declaration
```verse
# /Verse.org/SceneGraph/entity_handle
GetEntity<public>()<decides><reads>:entity = external {}
```

## Arguments and return values
- No arguments.
- Return value: `entity`.

## Failures and effects
- `<decides>`: call `H.GetEntity[]` in a failure context such as `if`.
- `<reads>`: cannot be called from a function with `<computes>` (Verified (v43.12, in the editor), error 3512). It can be called from `<transacts>`.
- When it fails (as seen in the editor): not seen with v43.12. Some entity was returned on either the Source or Target side, and also on the Source side of a volume query.

## Behavior in the editor (v43.12)
| Case | Situation | Returned entity |
|---|---|---|
| - | `SourceMeshHandle` of an Overlap / Sweep between entities | The entity that called the query |
| — | Same `TargetMeshHandle` | The entity that was hit |
| — | `SourceMeshHandle` of an Overlap passed a volume (`collision_sphere`) | **simulation entity** (the same whether the calling entity is A, B, or the simulation entity) |
| Point | `SourceMeshHandle` of a Sweep of a point (`collision_point`) | Something that is not the calling entity (whether it is the simulation entity is unverified) |
| From parent | Swept from the parent P (with a mesh) and hit the child Q | Source = P, Target = Q |
| After removal | `TargetMeshHandle` after removing the target from the scene | The removed entity is returned as is (both in the same frame and 0.5 seconds later) |
| Character | `TargetMeshHandle` that hit the character | The character's entity (the same as `fort_character.GetEntity[]`) |

## Notes
- It is returned even for targets that have been removed from the scene, so check with `E.IsInScene[]` or similar before using it.
- The Source side of a volume query is a simulation entity. Do not treat it as "yourself".

## Example
```verse
for (Hit : Self.Entity.FindSweepHits(Displacement)):
    if (Other := Hit.TargetMeshHandle.GetEntity[], Other.IsInScene[]):
        HandleHit(Other)
```
