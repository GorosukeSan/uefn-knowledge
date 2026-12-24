# component

> Summary: The base class for the parts you attach to an `entity`. You write logic and data in a class derived from it and add that class to an entity.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to write one behavior, such as "lights up when touched" or "turns every three seconds", as one part. A part can be attached to any entity you place and combined freely with others.

Always declare your own class as `class<final_super>(component)`. Without `<final_super>` it cannot be added to an entity. Classes derived further from your class do not need it.

An entity can have only one component from the same base-class group. The editor refuses a second one (v43.00), and a second one added from code does not run (v44.00). If you want two lights derived from `light_component`, use two entities ([one component per base class](../../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)).

## How to use it
This alarm blinks a light when someone overlaps the mesh. Subscribing, waiting and looping, and cleaning up each go in their own function.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on an entity that has a mesh and a light
alarm_component<public> := class<final_super>(component):
    @editable
    BlinkCount:int = 5

    @editable
    BlinkSeconds:float = 0.3

    AlarmRequested:event() = event(){}
    var Subscriptions:[]cancelable = array{}

    # Setup that finishes at once
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    # Work that waits
    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[light_component]):
            Light.Disable()
            loop:
                AlarmRequested.Await()
                Blink(Light)

    # Cleanup
    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        # Only for a person's body
        if (Other.GetComponent[possessable_component].Agent?):
            AlarmRequested.Signal()

    Blink(Light:light_component)<suspends>:void =
        for (Index := 1..BlinkCount):
            Light.Enable()
            Sleep(BlinkSeconds)
            Light.Disable()
            Sleep(BlinkSeconds)
```

Where to write something depends on whether it waits. Setup and subscriptions that finish at once go in [OnBeginSimulation](OnBeginSimulation.md), anything with `Sleep` or `Await` in [OnSimulate](OnSimulate.md), and unsubscribing in [OnEndSimulation](OnEndSimulation.md). A subscribed function cannot wait, so the sample hands the work to `OnSimulate` with `AlarmRequested.Signal()`.

Messages from other components arrive in [OnReceive](OnReceive.md). If per-frame work must run before or after physics, subscribe to `TickEvents.PrePhysics` or `TickEvents.PostPhysics`. The value passed is the number of seconds since the last call.

## Order of calls
1. `OnAddedToScene`: when it enters the scene
2. `OnBeginSimulation`: when it starts running
3. `OnSimulate`: starts right after that and keeps running while it waits
4. `OnSimulate` is cancelled: this stops first when the component is removed
5. `OnEndSimulation`
6. `OnRemovingFromScene`: just before it leaves the scene

Normally `OnBeginSimulation` to `OnEndSimulation` is enough. `OnAddedToScene` and `OnRemovingFromScene` are for cases such as cleaning up something that may be removed before it starts running.

## Behavior and notes
Moving the entity to another parent runs the whole end and start sequence again (v44.10). Do not assume the functions are called only once; clean up at the end what you created at the start.

`RemoveFromEntity()` removes only that component and keeps the entity. It can only be added back to the same entity, and then starts over from `OnAddedToScene`.

`IsInScene[]` still succeeds inside `OnRemovingFromScene`, and `IsSimulating[]` inside `OnEndSimulation` (v44.00). They cannot tell you during cleanup that the component is already gone.

`SendDown` on a component calls only that component's own `OnReceive`; neither another component on the same entity nor a child received the event (v44.00). If you forget `Entity.`, this is the one that is called, without an error. To reach other components on the entity and its children, use [Entity.SendDown](../entity/SendDown.md).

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
| Field | Description |
| --- | --- |
| `Entity` | The entity it is attached to. Required when you construct a component |
| `TickEvents` | Events that arrive every frame before (`PrePhysics`) and after (`PostPhysics`) physics |

## Functions
| Function | Description |
| --- | --- |
| `OnAddedToScene` | Called when it enters the scene |
| [OnBeginSimulation](OnBeginSimulation.md) | Called when it starts running. Put setup and subscriptions here |
| [OnSimulate](OnSimulate.md) | Called next and may wait. Put loops here |
| [OnEndSimulation](OnEndSimulation.md) | Called when it stops running. Unsubscribe and clean up here |
| `OnRemovingFromScene` | Called just before it leaves the scene |
| [OnReceive](OnReceive.md) | Receives a `scene_event` that was sent |
| `SendDown` | Hands a `scene_event` to this component only |
| `RemoveFromEntity` | Removes this component from its entity |
| `IsInScene` | Succeeds while it is in the scene |
| `IsSimulating` | Succeeds while it is running |

## Related
- [Component lifecycle](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
- [Measured order of calls](../../../uefn/02_SceneGraphDesign/CallOrder.md)
