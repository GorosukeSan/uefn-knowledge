# entity.GetComponent

> Summary: Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context. Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase. Fails if no component of `component_type` exists or can be accessed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
# Fails if no component of `component_type` exists or can be accessed.
GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads>:component_type
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetComponent for three types on an entity with probe_component attached` → `probe=ok base=ok other=fail`
- Partially verified (v44.00, in the editor): `Loop over GetComponents() and count type casts to probe_component / probe_component2, and check whether it is the same component as GetComponent` → `total=2 castProbe=1 castProbe2=0 same=t` — second direction: probe=ok base=ok other=fail
