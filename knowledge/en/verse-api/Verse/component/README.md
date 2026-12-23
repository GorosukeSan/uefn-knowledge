# component

> Summary: Base class for authoring logic and data in the SceneGraph. Using components you can author re-usable building blocks of logic and data which can then be added to entities in the scene.  Components are a very low level building block which can be used in many ways. For example: * Exposing engine level concepts like mesh or sound * Adding gameplay capabilities like damage or interaction * Storing an inventory for a character in the game  As components are generic there is no specific way that they must be used. It is up to the needs of your experience if you use one big game component or if you break up logic into many small components.  Classes deriving from component must also specify `<final_super>` to be added to entities. This ensures the class will always derive directly from `component`. Further subclassing of the initial derived component is allowed and does not require specifying `<final_super>` on the derived classes.  Only one instance of a component from each subclass group can be added to an entity at a time. For example, given this group of components, only one light_component can exist on a single entity. To create multiple lights you should use multiple entities.  light_component             := class<final_super>(component){} capsule_light_component     := class<final>(light_component){} directional_light_component := class<final>(light_component){} spot_light_component        := class<final>(light_component){} sphere_light_component      := class<final>(light_component){} rect_light_component        := class<final>(light_component){}  ============================================================================== Component Lifetime  Components move through a series of lifetime functions as they are added to entities, added to the scene, and begin running in the simulation. Components should override these methods to perform setup and run their simulation.  As a component shuts down it will then move through shutdown version of these functions, giving users the opportunity to clean up any retained state on the component before it is disposed . Lifetime Methods: OnAddedToScene OnBeginSimulation -> OnSimulate<suspends> OnEndSimulation OnRemovingFromScene ==============================================================================
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Base class for authoring logic and data in the SceneGraph. Using components you
# can author re-usable building blocks of logic and data which can then be added to
# entities in the scene.
# 
# Components are a very low level building block which can be used in many ways.
# For example:
# * Exposing engine level concepts like mesh or sound
# * Adding gameplay capabilities like damage or interaction
# * Storing an inventory for a character in the game
# 
# As components are generic there is no specific way that they must be used.
# It is up to the needs of your experience if you use one big game component
# or if you break up logic into many small components.
# 
# Classes deriving from component must also specify `<final_super>` to be added
# to entities. This ensures the class will always derive directly from `component`.
# Further subclassing of the initial derived component is allowed and does not require
# specifying `<final_super>` on the derived classes.
# 
# Only one instance of a component from each subclass group can be added to an entity
# at a time. For example, given this group of components, only one light_component can
# exist on a single entity. To create multiple lights you should use multiple entities.
# 
# light_component             := class<final_super>(component){}
# capsule_light_component     := class<final>(light_component){}
# directional_light_component := class<final>(light_component){}
# spot_light_component        := class<final>(light_component){}
# sphere_light_component      := class<final>(light_component){}
# rect_light_component        := class<final>(light_component){}
# 
# ==============================================================================
# Component Lifetime
# 
# Components move through a series of lifetime functions as they are added
# to entities, added to the scene, and begin running in the simulation. Components
# should override these methods to perform setup and run their simulation.
# 
# As a component shuts down it will then move through shutdown version of these
# functions, giving users the opportunity to clean up any retained state on the
# component before it is disposed
# .
# Lifetime Methods:
# OnAddedToScene
# OnBeginSimulation -> OnSimulate<suspends>
# OnEndSimulation
# OnRemovingFromScene
# ==============================================================================
component<native><public> := class<abstract><unique><castable><final_super_base>:
    @predicts_extern
    # The parent entity of this component.
    #   * Components must have a parent entity pointer provided when being constructed.
    #   * Components cannot be moved between parents.
    Entity<native><predicts><public>:entity

    # Called when the component is added to the scene by parenting it under the simulation entity or another entity already in the scene.
    #   * Querying for components in the scene is valid after this phase completes.
    OnAddedToScene<native><native_callable><protected>():void

    # Called when the component begins simulating within the scene.
    #   * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
    #   * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
    OnBeginSimulation<native><native_callable><protected>():void

    # Called when the component begins simulating within the scene.
    #   * Use this to add asynchronous/suspends update logic for a component.
    #   * `OnBeginSimulation` is guaranteed to run before `OnSimulate`.
    #   * `OnSimulate` will be cancelled before `OnEndSimulation`
    OnSimulate<native_callable><protected>()<suspends>:void = external {}

    # Called when the component ends simulation within the scene.
    #   * Simulation ends on a component when the experience resets, the parent entity is removed from the scene.
    #   * Cached TickEvents cancelables should be canceled in `OnEndSimulation`.
    #   * `OnSimulate` task will be canceled before `OnEndSimulation` is called.
    #   * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
    OnEndSimulation<native><native_callable><protected>():void

    # Called when the component is about to be removed from the scene.
    #   * Components are removed from a scene when the parent entity is removed from the scene.
    #   * `OnRemovingFromScene` is only called on components that have already had `OnAddedToScene` called.
    OnRemovingFromScene<native><native_callable><protected>():void

    # Removes the component from the entity.
    #   * Removed components are removed from the scene and can only be added back to the same entity.
    #   * Flows through `OnEndSimulation`-> `OnRemovingFromScene`.
    RemoveFromEntity<native><final><public>():void

    # Succeeds if the component is currently in the scene.
    #   * After `OnAddedToScene` is called this call succeeds.
    #   * After `OnRemovingFromScene` is called this call fails.
    IsInScene<native><final><public>()<decides><reads><predicts>:void

    # Succeeds if the component is currently simulating.
    #   * After `OnBeginSimulation` is called this call succeeds.
    #   * After `OnEndSimulation` is called this call fails.
    IsSimulating<native><final><public>()<decides><reads>:void

    # Set callbacks to `TickEvents.PrePhysics` and `TickEvents.PostPhysics` to receive per-frame updates before and after physics is updated on your object.
    var<private> TickEvents<protected>:tick_events = external {}

    # Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event.
    SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic

    @available {MinUploadedAtFNVersion := 4000}
    # Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
    OnReceive<native_callable><protected>(SceneEvent:scene_event):logic = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Entity` | `Entity<native><predicts><public>:entity` | The parent entity of this component. * Components must have a parent entity pointer provided when being constructed. * Components cannot be moved between parent |
| `TickEvents` | `var<private> TickEvents<protected>:tick_events = external {}` | Set callbacks to `TickEvents.PrePhysics` and `TickEvents.PostPhysics` to receive per-frame updates before and after physics is updated on your object. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) | Called when the component is added to the scene by parenting it under the simulation entity or another entity already in |
| [OnBeginSimulation](OnBeginSimulation.md) | Called when the component begins simulating within the scene. * Use this to set up TickEvent callbacks or other setup th |
| [OnSimulate](OnSimulate.md) | Called when the component begins simulating within the scene. * Use this to add asynchronous/suspends update logic for a |
| [OnEndSimulation](OnEndSimulation.md) | Called when the component ends simulation within the scene. * Simulation ends on a component when the experience resets, |
| [OnRemovingFromScene](OnRemovingFromScene.md) | Called when the component is about to be removed from the scene. * Components are removed from a scene when the parent e |
| [RemoveFromEntity](RemoveFromEntity.md) | Removes the component from the entity. * Removed components are removed from the scene and can only be added back to the |
| [IsInScene](IsInScene.md) | Succeeds if the component is currently in the scene. * After `OnAddedToScene` is called this call succeeds. * After `OnR |
| [IsSimulating](IsSimulating.md) | Succeeds if the component is currently simulating. * After `OnBeginSimulation` is called this call succeeds. * After `On |
| [SendDown](SendDown.md) | Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event. |
| [OnReceive](OnReceive.md) | Respond to a scene event. Return true to consume the event and halt propagation to the next entity. |

## Specification

## Notes
- Editor records (`[B26-...]` and others) are on each hook's page. The record that checked the call order in UEFN is one round of add → put in the scene → remove (`Added,Begin,Simulate,End,Removing`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
    OnEndSimulation<override>():void =
        (super:)OnEndSimulation()
```
