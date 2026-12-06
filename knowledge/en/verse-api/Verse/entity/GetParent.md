# entity.GetParent

> Summary: Returns the parent entity of this entity. * The parent entity controls the lifetime of its child entities and components. When an entity is removed from the scene, all its child entities and components will be removed as well. * Method fails if there is currently no parent entity.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the parent entity of this entity.
# * The parent entity controls the lifetime of its child entities and components. When an entity
# is removed from the scene, all its child entities and components will be removed as well.
# * Method fails if there is currently no parent entity.
GetParent<native><final><public>()<decides><reads>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetParent[] of a child added with AddEntities` → `parent`
- Partially verified (v44.00, in the editor): `GetParent[] of the simulation entity` → `fail`
- Partially verified (v44.00, in the editor): `GetParent[] of an entity that was not added anywhere` → `fail`
- Partially verified (v44.00, in the editor): `With parent P > child K > grandchild G, check the round trip from GetEntities()[0] and what you reach by following GetParent[] from the grandchild 1 to 3 times` → `viaList=t twoUp=t threeUpIsSim=t` — second direction: GetParent[] of a child added with AddEntities was the parent
