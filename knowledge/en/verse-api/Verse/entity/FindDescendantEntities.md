# entity.FindDescendantEntities

> Summary: Finds all descendant entities including `InEntity` of type `entity_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all descendant entities including `InEntity` of type `entity_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntities<native><public>(entity_type:castable_subtype(entity))<transacts>:generator(entity_type)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindDescendantEntities(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The child and grandchild are probe_entity and another child is entity → search with probe_entity / entity` → `probe=2 entity=4`
- Partially verified (v44.00, in the editor): `In a tree where a child, a grandchild, and a grandchild on another branch are probe_entity, compare the count of FindDescendantEntities with the count obtained by recursing GetEntities` → `find probe=3 entity=5 / manual probe=3 entity=5` — Other direction: probe=2 entity=4
- Verified (v44.00, in the editor; 2 ways: the expected count and the count by recursing GetEntities)

## Specification
- The traversal first checks `InEntity` itself. If it matches the type it is included (UEFN editor record: searching `entity` in a tree of itself, child and grandchild gives a count including itself).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

my_entity := class<concrete>(entity){}

# 自分を含む子孫から my_entity を数える
CountMine(E:entity):int =
    var N:int = 0
    for (X : E.FindDescendantEntities(my_entity)):
        set N += 1
    N
```
