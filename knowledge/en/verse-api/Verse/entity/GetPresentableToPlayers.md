# entity.GetPresentableToPlayers

> Summary: Get the players that this entity is currently be presented to. False = presentable to everyone, array = presentable to no one.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
