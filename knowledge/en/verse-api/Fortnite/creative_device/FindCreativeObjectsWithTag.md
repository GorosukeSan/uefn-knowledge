# creative_device.FindCreativeObjectsWithTag

> Summary: Goes through the level and yields the devices and props that carry a tag of the given type.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when many devices share a role and filling an `@editable` array one by one is too much work. With tags set in the level, the code and settings stay the same as the number grows. If there are only one or two fixed targets, a direct `@editable` reference makes a missing assignment easier to notice.

## How to use it
Make an empty class that inherits from `tag` and put that tag on the devices you want to find. The function yields `creative_object_interface`, so cast it to the type you need, as in `barrier_device[Object]`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

gate_tag := class(tag){}

gate_tag_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{OpenButton.InteractedWithEvent.Subscribe(OnOpenPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnOpenPressed(Agent:agent):void =
        var OpenedCount:int = 0
        for (Object : FindCreativeObjectsWithTag(gate_tag), Gate := barrier_device[Object]):
            Gate.Disable()
            set OpenedCount += 1
        Print("Gates opened: {OpenedCount}")
```

The cast is written in the `for` clause. If something other than a barrier carries the same tag, it is skipped and the loop goes on. The example counts the opened gates so that 0 tells you a tag is missing. A missing tag does not break the build, so you only find out when you run the game.

## Behavior and notes
- The result is a `generator`, which has no `Length` and no index access. If you need the count or the first item, turn it into an array with `for` ([arrays and generators](../../../uefn/01_VerseLanguage/MutabilityAndContainers.md)).
- A tag added at runtime with `AddTag` was found too (v44.00).
- Call it from a device that is placed and running in the level. Called on an object you only constructed in code, such as `gate_tag_device{}`, it finds nothing.
- Pass the tag type (`gate_tag`). The overload that takes a value (`gate_tag{}`) is deprecated.
- Right after the start, a target may not be found yet. [Finding and placing devices](../../../uefn/04_Gameplay_Platform/DeviceReferenceAndLookup.md) shows how to wait a little and search again.

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```
