# entity.GetPresentableToPlayers

> Summary: Get the players that this entity is currently be presented to. False = presentable to everyone, array = presentable to no one.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Get the players that this entity is currently be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).GetPresentableToPlayers<native><public>()<transacts>:?[]player
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.GetPresentableToPlayers(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPresentableToPlayers() of an entity that did nothing` → `false(all)`
- Partially verified (v44.00, in the editor): `Reading of the entity reached by walking GetParent to the root, and GetSimulationEntity, GetSession, GetPresentableToPlayers` → `rootIsSim=1 inScene=1 detachedSim=0 detachedInScene=0 presentable none>0>none`

## Specification
- The return value is `?[]player`. `false` shows it to everyone; if an array is set, only to those players (empty array = shown to no one). Digest description.
- Reading right after SetPresentableToPlayers returns the same array (UEFN editor record: setting `option{array{}}` and reading back gives an array of length 0).
- Setting it on the parent does not change the child's value (the child has no component, so `false` is returned; UEFN editor record). Whether the parent's setting affects the child's display cannot be read with `GetPresentableToPlayers`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 特定のプレイヤーに制限されているか
IsRestricted(E:entity):logic =
    if (List := E.GetPresentableToPlayers()?):
        true
    else:
        false
```
