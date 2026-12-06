# entity.SetPresentableToPlayers

> Summary: Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
