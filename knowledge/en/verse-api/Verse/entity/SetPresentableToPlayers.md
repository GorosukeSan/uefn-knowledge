# entity.SetPresentableToPlayers

> Summary: Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).SetPresentableToPlayers<native><public>(Players:?[]player):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.SetPresentableToPlayers(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set option{array{}} and read it back` → `list(0)`
- Partially verified (v44.00, in the editor): `Set option{array{}} on the parent → GetPresentableToPlayers() of the child` → `child false(all)`
- Partially verified (v44.00, in the editor): `Reading of the entity reached by walking GetParent to the root, and GetSimulationEntity, GetSession, GetPresentableToPlayers` → `rootIsSim=1 inScene=1 detachedSim=0 detachedInScene=0 presentable none>0>none`

## Specification
- Setting it on the parent leaves the child's `GetPresentableToPlayers()` at `false` (UEFN editor record). The child gets no setting of its own.
- Digest description: `false` = shown to everyone, `array` = only the players in that array (empty array = shown to no one).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 指定したプレイヤーにだけ見せる
ShowOnlyTo(E:entity, P:player):void =
    E.SetPresentableToPlayers(option{array{P}})

# 全員に戻す（false は変数に入れて渡す）
ShowToAll(E:entity):void =
    var All:?[]player = false
    E.SetPresentableToPlayers(All)
```
