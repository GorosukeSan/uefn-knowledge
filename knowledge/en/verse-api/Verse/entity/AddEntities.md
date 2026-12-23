# entity.AddEntities

> Summary: Adds the provided entities as children of this entity. * If child entity already has a parent, removes the entity from its current parent and adds it to the new one. * Added child entities will move through their lifetime methods until they match the state of the new parent.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Adds the provided entities as children of this entity.
# * If child entity already has a parent, removes the entity from its current parent and adds it to the new one.
# * Added child entities will move through their lifetime methods until they match the state of the new parent.
AddEntities<native><final><public>(NewChildEntities:[]entity):void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEntities().Length after AddEntities of 3 entities` → `3`
- Partially verified (v44.00, in the editor): `Move a child of P1 over with P2.AddEntities` → `P1=0 P2=1 parentIsP2=true`
- Partially verified (v44.00, in the editor): `AddEntities with an array containing the same entity twice` → `1`
- Partially verified (v44.00, in the editor): `AddEntities itself` → `children=0 parentIsSim=true`
- Partially verified (v44.00, in the editor): `AddEntities with parent P to child K (cycle)` → `P.parentIsK=false K.parentIsP=true`
- Partially verified (v44.00, in the editor): `After AddEntities of three, check with GetParent[] of each child and the descendant count of a recursion that does not use GetEntities` → `A=t B=t C=t descAll=4` — Other direction: GetEntities().Length was 3
- Partially verified (v44.00, in the editor): `Reparent P1's child K with P2.AddEntities, and check with the recursive descendant count and K's GetParent[] (do not use GetEntities().Length)` → `descP1=1 descP2=2 parentIsP2=t` — second direction: P1=0 P2=1 parentIsP2=true
- Partially verified (v44.00, in the editor): `Before and after AddEntities of itself, see whether the number of children of the simulation entity changes` → `simChildren before=22 after=22 descP=1 parentIsSim=t` — second direction: children=0 parentIsSim=true
- Verified (v44.00, in the editor; 2 ways: the number of GetEntities, and the children's GetParent and recursive descendant count)

## Example
```verse
using { /Verse.org/SceneGraph }

# 子を足す（配列で渡す）
Attach(Parent:entity, Child:entity):void =
    Parent.AddEntities(array{Child})
```
