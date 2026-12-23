# entity.FindDescendantComponents

> Summary: Finds all components attached to descendant entities to and including `InEntity` of type `component_type`. The order of the returned components is unspecified and subject to change.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all components attached to descendant entities to and including `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindDescendantComponents<native><public>(component_type:castable_subtype(component))<transacts><predicts>:generator(component_type)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindDescendantComponents(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `probe_component on itself and a child → count` → `2`
- Verified (v44.00, in the editor; the count determined by the built tree and the counts from separate ancestor and descendant searches): `Compare 4 ancestor searches and 2 descendant searches with counts from walking GetParent / GetEntities by hand` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## Specification
- The traversal starts from InEntity itself. Its own components are included (UEFN editor record: 2 results, itself and a child).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

score_component := class<final_super>(component):
    var Score:int = 0

# 子孫の score_component の Score を合計する
TotalScore(E:entity):int =
    var Total:int = 0
    for (C : E.FindDescendantComponents(score_component)):
        set Total += C.Score
    Total
```
