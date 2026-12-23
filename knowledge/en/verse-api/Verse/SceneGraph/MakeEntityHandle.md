# SceneGraph.MakeEntityHandle

> Summary: Returns a handle that refers to the `Target` entity.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Returns a handle that refers to the `Target` entity.
MakeEntityHandle<constructor><public>(Target:entity)<computes>:entity_handle = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeEntityHandle(A).GetEntity[] / the handle of an entity removed from the scene` → `back=same removed=got`

## Specification
- `entity_handle` is the base of `component_handle` and `mesh_part_handle`, and `mesh_part_handle` can be passed to the argument of `entity_handle` (in the editor. [entity_handle](../entity_handle/README.md)).

## Example
```verse
using { /Verse.org/SceneGraph }
Wrap(E:entity)<computes>:entity_handle = MakeEntityHandle(E)
Unwrap(H:entity_handle)<reads><decides>:entity = H.GetEntity[]
```
