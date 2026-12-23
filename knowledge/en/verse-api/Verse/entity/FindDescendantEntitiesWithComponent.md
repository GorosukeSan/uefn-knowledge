# entity.FindDescendantEntitiesWithComponent

> Summary: Finds all descendant entities including `InEntity` containing a component of type `component_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all descendant entities including `InEntity` containing a component of type `component_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithComponent<native><public>(component_type:castable_subtype(component))<transacts>:generator(entity)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindDescendantEntitiesWithComponent(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `probe_component on itself and one child → count (does it include itself)` → `2`
- Verified (v44.00, in the editor; the count determined by the built tree and the counts from separate ancestor and descendant searches): `Compare 4 ancestor searches and 2 descendant searches with counts from walking GetParent / GetEntities by hand` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## Specification
- The traversal first checks `InEntity` itself. Itself is included (UEFN editor record: added to itself and 1 child, 2 results).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

score_component := class<final_super>(component):
    var Score:int = 0

# score_component を持つ子孫の entity
Scorers(E:entity):[]entity =
    for (X : E.FindDescendantEntitiesWithComponent(score_component)):
        X
```
