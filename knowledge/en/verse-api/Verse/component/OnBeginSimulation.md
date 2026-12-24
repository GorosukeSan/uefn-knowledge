# component.OnBeginSimulation

> Summary: Called once when the component starts running. Put work that finishes immediately here: subscriptions, the initial look, values you want to remember.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

`Sleep` and `Await` are not available. Work that waits belongs in [OnSimulate](OnSimulate.md), which starts right after this.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on the same entity as an area mesh. Counts what is inside
area_occupancy_component<public> := class<final_super>(component):
    var Count<private>:int = 0
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Count = 0
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)
        else:
            Print("occupancy: no mesh on this entity")

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        set Count += 1

    OnExited(Other:entity):void =
        set Count -= 1
```

The first line, `(super:)OnBeginSimulation()`, lets the parent class do its setup first. If you derive from your own base class or from `basic_interactable_component` and forget it, the parent's setup is skipped.

## Behavior and notes
Do not assume that other components are ready. The order within the same phase is not defined. Limit yourself to getting a neighbor with `GetComponent[]` and reading its settings, and move work that needs it running to `OnSimulate`, after `Sleep(0.0)`.

Avoid moving a prefab created at runtime from here. When the root component moved it with `SetGlobalTransform`, the child entities stayed in the old place (v43.00).

It is called again when the entity moves to another parent, or when an item is put into an inventory with `AddItem` (v44.10). Cancel subscriptions in `OnEndSimulation`, as in the sample, so they do not pile up with every call.

## Declaration
```verse
# Called when the component begins simulating within the scene.
# * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
# * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
OnBeginSimulation<native><native_callable><protected>():void
```

## Related
- [Component lifecycle](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
- [Measured order of calls](../../../uefn/02_SceneGraphDesign/CallOrder.md)
