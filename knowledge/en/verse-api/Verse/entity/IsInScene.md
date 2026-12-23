# entity.IsInScene

> Summary: Succeeds if the entity is currently in the scene. * Succeeds once the entity is added under the simulation entity or under another entity already in the scene. * Fails once the entity, or an entity above it, is removed from the scene with `RemoveFromParent`. * Callable from <predicts> code: code that keeps a reference to an entity can check it before it reads the entity.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds if the entity is currently in the scene.
# * Succeeds once the entity is added under the simulation entity or under another entity already in the scene.
# * Fails once the entity, or an entity above it, is removed from the scene with `RemoveFromParent`.
# * Callable from <predicts> code: code that keeps a reference to an entity can check it before it reads the entity.
(InEntity:entity).IsInScene<native><public>()<decides><reads><predicts>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- Extension function: call `X.IsInScene(...)` on a value of `entity`

## Behavior in the editor
- v44.00: `An entity that was only created / an entity added with MakeE / an entity added and then RemoveFromParent` → `new=out added=in removed=out`
- v44.00: `A child under a parent. Look at the child before and after RemoveFromParent on the parent` → `child=out afterParentRemoved=out before=in`
- v44.00: `AddEntities the removed entity again (right after and one frame later)` → `readd=in sameFrame=in`
- v44.00: `Reading of the entity reached by walking GetParent to the root, and GetSimulationEntity, GetSession, GetPresentableToPlayers` → `rootIsSim=1 inScene=1 detachedSim=0 detachedInScene=0 presentable none>0>none`

## Specification
- Removing an entity with RemoveFromParent makes it false, and when the parent is removed the descendants become false too (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }

# シーンにいるときだけ処理する
RunIfInScene(E:entity):logic =
    if (E.IsInScene[]):
        true
    else:
        false
```
