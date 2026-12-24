# entity.GetComponent

> Summary: Returns one component of a given type from the same entity. It fails if there is none, so it is written as an `if` condition.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

This is the basic way to ask a neighboring component to do something. The type may be a base class: searching for `light_component` finds a `sphere_light_component` or a `spot_light_component`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on the same entity as a light. Turns it on for a limited time
timed_light_component<public> := class<final_super>(component):
    @editable
    LitSeconds:float = 5.0

    OnSimulate<override>()<suspends>:void =
        # Searching by light_component accepts any kind of light
        if (Light := Entity.GetComponent[light_component]):
            Light.Enable()
            Sleep(LitSeconds)
            Light.Disable()
        else:
            Print("timed_light: no light on this entity")
```

A forgotten component causes no error; execution just goes to `else`. With a `Print` there, you immediately see why something you placed does nothing.

## Behavior and notes
As long as each entity has only one component from a base-class group, there is no question of which one you get ([one component per base class](../../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)). Components on a child or parent are not considered. To search the hierarchy, use `FindDescendantComponents` or `FindAncestorComponents`.

A component you get inside `OnBeginSimulation` may not be initialized yet. The digest says the returned component is first brought to the same phase, but in a v43.00 session it depended on the order in the array passed to `AddComponents`: when the asking component came first, the other one had not reached `OnBeginSimulation`; when the other one came first, it had. Put work that relies on the other component being ready in `OnSimulate`, after `Sleep(0.0)`.

## Declaration
```verse
# Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
# Fails if no component of `component_type` exists or can be accessed.
GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads><predicts>:component_type
```
