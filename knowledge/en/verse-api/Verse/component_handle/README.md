# component_handle

> Summary: A reference to a particular `component`. `GetComponent[]` returns the `component` it refers to.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It arrives as `Emitter` and `Detector` in sight and hearing events, or as `TargetMeshHandle` in hit results. If you only need to know who it was, `GetEntity[]` is enough. Call `GetComponent[]` when you want to read or change the `component` itself.

## How to use it
This turns off the light a handle refers to.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

TurnOff(Handle:component_handle(light_component)):void =
    if:
        Light := Handle.GetComponent[]
        Light.IsInScene[]
    then:
        Light.Disable()
```

The type argument says what kind of `component` it refers to. What you get from a `component_handle(light_component)` can be used as a light right away.

## Behavior and notes
- `GetComponent[]` can fail, for example when what was hit has no mesh. `GetEntity[]` still succeeds then, so you can carry on with the `entity` (v43.12).
- You cannot create one yourself or inherit from it.
- Some functions take the handle rather than the `component`. Pass them the handle you received, without unwrapping it.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```

## Functions
| Function | Description |
| --- | --- |
| [GetComponent](GetComponent.md) | Returns the `component`. Fails when it cannot |
| [GetEntity](../entity_handle/GetEntity.md) | Returns the `entity` the `component` is on |

## Related
- [entity_handle](../entity_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
