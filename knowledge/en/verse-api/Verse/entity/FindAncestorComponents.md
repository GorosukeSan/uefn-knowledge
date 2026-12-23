# entity.FindAncestorComponents

> Summary: Finds all components attached to ancestor entities to `InEntity` of type `component_type`. The order of the returned components is unspecified and subject to change.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all components attached to ancestor entities to `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindAncestorComponents<native><public>(component_type:castable_subtype(component))<transacts><predicts>:generator(component_type)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindAncestorComponents(...)` on a value of `entity`

## Behavior in the editor
- v44.00: `probe_component on the parent and itself, search from itself → count` → `1`
- v44.00: `Compare 4 ancestor searches and 2 descendant searches with counts from walking GetParent / GetEntities by hand` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

score_component := class<final_super>(component):
    var Score:int = 0

# 祖先の score_component の合計
AncestorScore(E:entity):int =
    var Total:int = 0
    for (C : E.FindAncestorComponents(score_component)):
        set Total += C.Score
    Total
```
