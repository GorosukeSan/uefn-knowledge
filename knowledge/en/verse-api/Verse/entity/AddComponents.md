# entity.AddComponents

> Summary: Adds components to an entity. If the entity is in the scene, they start running right away.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

Use it to assemble an entity created at runtime, or to add a feature only when a condition is met. Construct each component with `Entity := the entity it goes on`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A power-up that lasts for a while and then removes itself
power_up_component<public> := class<final_super>(component):
    Seconds<public>:float = 5.0

    OnSimulate<override>()<suspends>:void =
        Print("power up: start")
        Sleep(Seconds)
        Print("power up: end")
        RemoveFromEntity()

# The side that hands out the power-up
power_up_giver_component<public> := class<final_super>(component):
    # Does nothing if one is already there. Returns true if it was added
    Give<public>(Target:entity):logic =
        if (Target.GetComponent[power_up_component]):
            false
        else:
            Target.AddComponents(array{power_up_component{Entity := Target, Seconds := 8.0}})
            true
```

`Give` checks with `GetComponent[]` first because a second copy of the same component would not run.

## Behavior and notes
`OnAddedToScene`, `OnBeginSimulation` and `OnSimulate` are called in that order. In v44.00 all three had been called by the time `AddComponents` returned. Pass settings when you construct the component, like `Seconds := 8.0` in the sample, instead of writing them afterwards.

On an entity outside the scene, nothing is called yet. The components start together when `AddEntities` puts the entity in the scene. If you add all contents first and call `AddEntities` last, they start as a complete set.

An entity can have only one component from each base-class group, but breaking this rule gives no error. When two of the same type were added in v44.00, `GetComponents()` listed both, but the second did not enter the scene and `GetComponent[]` returned the first.

Adding a component to an entity other than the one it was constructed with is not supported. In v44.00 it is attached anyway with only an error in the log, but it has been announced that a future version will forbid it. Construct a new one for each entity.

Calls on a `player` or `agent` are ignored without an error (v44.10).

## Declaration
```verse
# Adds the provided components to the entity.
# * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon.
# * If a component is not allowed to be added to this entity it is skipped.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase.
# * Components are added following these rules:
# 1. All components are added to the entity child list.
# 2. All components have `OnAddedToScene` called (if this entity is in the scene).
# 3. All components have `OnBeginSimulation` called (if this entity is simulating).
AddComponents<native><final><public>(Components:[]component):void
```

## Related
- [One component per base class](../../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
- [Component lifecycle](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
