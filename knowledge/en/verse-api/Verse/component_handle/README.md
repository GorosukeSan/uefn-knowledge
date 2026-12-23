# component_handle

> Summary: Refers to a component of type `t` without granting access to it.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [SceneGraph_component_handle_Variance](SceneGraph_component_handle_Variance.md) |  |
| [GetComponent](GetComponent.md) | Returns the component this handle refers to. Fails if it is unset or not accessible. |

## Declaration
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```
- `SceneGraph_component_handle_Variance` appears to be a private declaration that decides the variance of the type parameter `t` (whether it can be treated as a subtype). The return value is `tuple(t, t)` and `t` appears only in output position, so it may be covariant (`component_handle(cube)` can be treated as `component_handle(mesh_component)`). Which one it is has not been verified (not tried in a build).

## Functions
| Function | Content |
|---|---|
| [GetComponent](GetComponent.md) | Returns the referenced component (type `t`). Fails if unset |
| [GetEntity](../entity_handle/GetEntity.md) | Inherited. The referenced entity |

## Properties
- Cannot be constructed or inherited (`<epic_internal>`; same as the base).
- There is a field `Component<epic_internal>:?t`. Trying to read it gives error 3593 (Verified (v43.12, in the editor)).
- `mesh_part_handle` can be passed to arguments of this type (`component_handle(mesh_component)`). It can be turned back with `mesh_part_handle[H]`.

## Related
- `MeshPartHandle`
- [entity_handle](../entity_handle/README.md) / [mesh_part_handle](../mesh_part_handle/README.md)
