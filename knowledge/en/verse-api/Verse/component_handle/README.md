# component_handle

> Summary: A reference to a component of type `t`. Get the component itself with `GetComponent[]`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
`Emitter` and `Detector` of perception events, `TargetMeshHandle` of hit results and so on are of this type or derive from it. Use it when you need to know which component was involved.

If the entity is all you need, the inherited `GetEntity[]` is enough. Call `GetComponent[]` to read or change values on the component itself.

## Behavior and notes
`GetComponent[]` can fail. On v43.12 it failed on a `TargetMeshHandle` whose target was not a mesh component. `GetEntity[]` still succeeded there, so you can carry on with the entity.

You cannot construct one or inherit from it. With the perception API, pass handles around as they are. Some functions take a handle rather than a component, such as `GetCurrentSightData`.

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
| Function | Description |
| --- | --- |
| [GetComponent](GetComponent.md) | Returns the component it refers to. Fails if it cannot be accessed. |
| [GetEntity](../entity_handle/GetEntity.md) | Inherited. Returns the entity the component is attached to. |

## Related
- [entity_handle](../entity_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
