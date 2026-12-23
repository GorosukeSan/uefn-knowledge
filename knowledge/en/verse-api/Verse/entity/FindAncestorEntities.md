# entity.FindAncestorEntities

> Summary: Finds all ancestor entities to `InEntity` of type `entity_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all ancestor entities to `InEntity` of type `entity_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntities<native><public>(entity_type:castable_subtype(entity))<transacts>:generator(entity_type)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindAncestorEntities(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Search from G in P(probe_entity) > K(entity) > G(probe_entity)` → `probe=1 entity=3`
- Verified (v44.00, in the editor; the count determined by the built tree and the count by walking GetParent): `Compare 4 ancestor searches and 2 descendant searches with counts from walking GetParent / GetEntities by hand` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## Specification
- Does not include itself. Walks from the parent toward the root (`FForEachEntityHelper::ForEachAncestorEntity`, until there is no parent). The UEFN editor record shows results that include up to the root simulation entity (3 results with `entity` from G in P > K > G).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

my_entity := class<concrete>(entity){}

# 自分より上にある my_entity
Owners(E:entity):[]my_entity =
    for (A : E.FindAncestorEntities(my_entity)):
        A
```
