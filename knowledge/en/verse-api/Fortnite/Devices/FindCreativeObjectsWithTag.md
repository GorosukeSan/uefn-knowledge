# Devices.FindCreativeObjectsWithTag

> Summary: Finds tagged devices and props from an entity. It is how a Scene Graph component gets hold of devices.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Inside a component, you cannot call `FindCreativeObjectsWithTag` directly as in a `creative_device`. Call it on your entity instead. To search inside a device, use [creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md).

## How to use it
When the round starts, this example opens every tagged barrier.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

event_gate_tag := class(tag){}

open_gates_component := class<final_super>(component):

    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array{Manager.SubscribeRoundStarted(OpenGates)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # Called when a round starts
    OpenGates()<suspends>:void =
        for (Object : Entity.FindCreativeObjectsWithTag(event_gate_tag), Gate := barrier_device[Object]):
            Gate.Disable()
```

The code does not call `Disable` at the top of `OnSimulate`, because devices may not be ready right after the start and the call can have no effect. It works inside the function passed to `SubscribeRoundStarted` ([when to call devices](../../../uefn/04_Gameplay_Platform/DeviceReferenceAndLookup.md)).

The tag goes on the devices placed in the level. The results are [creative_object_interface](../creative_object_interface/README.md) values, so convert them with `barrier_device[Object]` before use.

## Behavior and notes
- It finds nothing when called on an entity that is not in the scene.
- Finding nothing is not a failure. The `for` simply runs zero times, so count the results if you want to notice a missing tag.
- The version that takes a value (`event_gate_tag{}`) is deprecated. Pass the type.

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```
