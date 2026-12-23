# entity.GetComponents

> Summary: Returns the child components belonging to this entity which are accessible from the calling context.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the child components belonging to this entity which are accessible from the calling context.
GetComponents<native><final><public>()<reads><predicts>:[]component
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `GetComponents().Length of entity{}` → `0`
- v44.00: `GetComponents of an entity that only had SetGlobalTransform applied` → `2 transform=true`
- v44.00: `Read GetComponents().Length in the order: do nothing → GetGlobalTransform (read only) → SetLocalTransform` → `initial=0 afterGet=0 afterSetLocal=2 transform=t globalBefore=(L=0.000000,U=0.000000,F=0.000000)` — second direction: just SetGlobalTransform gave 2 (with a transform)

## Specification
- Only one component of the same base family (under `<final_super>`) can be on one entity (digest description of `component`). Even if 2 of the same family are attached, the second does not enter the scene (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }

score_component := class<final_super>(component):
    var Score:int = 0

# 付いている component のうち score_component だけを取り出す
Scores(E:entity):[]int =
    for (C : E.GetComponents(), S := score_component[C]):
        S.Score
```
