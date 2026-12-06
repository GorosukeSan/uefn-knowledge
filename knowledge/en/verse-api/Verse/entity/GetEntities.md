# entity.GetEntities

> Summary: Returns the child entities belonging to this entity which are accessible from the calling context. * This method only gets the direct entity children. To query multiple levels down the entity structure use the Find* query methods instead.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the child entities belonging to this entity which are accessible from the calling context.
# * This method only gets the direct entity children. To query multiple levels down the entity structure use
# the Find* query methods instead.
GetEntities<native><final><public>()<reads>:[]entity
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEntities().Length of an entity with 1 child and 1 grandchild` → `1`
- Partially verified (v44.00, in the editor): `Order of GetEntities() when added in the order A, B, C` → `ABC`
- Partially verified (v44.00, in the editor): `With 1 child and 1 grandchild, compare the GetEntities() length with the recursive descendant count, and whether the grandchild's GetParent[] is the parent or the child` → `direct=1 descAll=3 gParentIsK=t gParentIsP=f` — second direction: GetEntities().Length was 1 (grandchildren are not included)
