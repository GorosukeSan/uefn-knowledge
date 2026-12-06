# entity.GetSimulationEntity

> Summary: Returns the simulation entity parent for this entity. * The simulation entity is the rootmost entity in an experience. * Fails if this entity is not currently in the scene.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the simulation entity parent for this entity.
# * The simulation entity is the rootmost entity in an experience.
# * Fails if this entity is not currently in the scene.
(InEntity:entity).GetSimulationEntity<native><public>()<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetSimulationEntity(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSimulationEntity[] on an entity in the scene` → `same as device sim`
- Partially verified (v44.00, in the editor): `GetSimulationEntity[] of an entity{} that was only created (not added anywhere)` → `fail`
- Partially verified (v44.00, in the editor): `GetSimulationEntity[] on the simulation entity itself` → `self`
