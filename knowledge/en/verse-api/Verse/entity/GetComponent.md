# entity.GetComponent

> Summary: Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context. Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase. Fails if no component of `component_type` exists or can be accessed.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
# Fails if no component of `component_type` exists or can be accessed.
GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads><predicts>:component_type
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetComponent for three types on an entity with probe_component attached` → `probe=ok base=ok other=fail`
- Partially verified (v44.00, in the editor): `Loop over GetComponents() and count type casts to probe_component / probe_component2, and check whether it is the same component as GetComponent` → `total=2 castProbe=1 castProbe2=0 same=t` — second direction: probe=ok base=ok other=fail
- Verified (v44.00, in the editor; 2 ways: success per type, and the result of type-casting GetComponents (the same component))

## Specification
- Looping and type-casting `GetComponents()` also finds the same component (UEFN editor record: `same=t`).

## Example
```verse
using { /Verse.org/SceneGraph }

score_component := class<final_super>(component):
    var Score:int = 0

# Score を読む（component が無ければ失敗）
ReadScore(E:entity)<decides><reads>:int =
    E.GetComponent[score_component].Score
```
