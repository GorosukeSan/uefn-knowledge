# entity.FindDescendantComponents

> Summary: Collects every component of a given type from the entity itself and its descendants. A manager component uses it to drive all the parts placed below it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

Compared with listing each part in an `@editable` array, a part joins the group just by being duplicated as a child. If you always deal with one specific part, on the other hand, an `@editable` reference makes the relationship clearer.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on the parent of a group of lights and switches all of them
light_group_component<public> := class<final_super>(component):
    @editable
    BlackoutSeconds:float = 3.0

    # Turns everything off, then back on
    Blackout<public>()<suspends>:void =
        for (Light : Entity.FindDescendantComponents(light_component)):
            Light.Disable()
        Sleep(BlackoutSeconds)
        for (Light : Entity.FindDescendantComponents(light_component)):
            Light.Enable()

    # To get just one, build an array first. Fails if there is none
    FirstLight<public>()<transacts><decides>:light_component =
        Lights := for (Light : Entity.FindDescendantComponents(light_component)):
            Light
        Lights[0]
```

The result is a `generator`, which cannot be indexed. When you want only one, turn it into an array with `for` and take `[0]`, as `FirstLight` does. Finding nothing is not a failure; the `for` simply runs zero times.

## Behavior and notes
Components on the starting entity are included. If the manager and the parts share a type, filter yourself out so that you are not processed twice.

The type matches derived classes too, and the order is unspecified. For something like lighting lamps from left to right, give each part an `@editable` number and sort.

Only the hierarchy at the time of the call is searched. Parts added later are not included, so call it again each time if parts come and go.

For a part to find the manager above it, use `FindAncestorComponents`, which goes the other way and does not include the starting entity.

## Declaration
```verse
# Finds all components attached to descendant entities to and including `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindDescendantComponents<native><public>(component_type:castable_subtype(component))<transacts><predicts>:generator(component_type)
```
