# creative_device

> Summary: Base class for turning your own Verse logic into a device you can place in a level. It lets you run code when the game starts and when it ends.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Inherit from it when you want to connect placed buttons and triggers with your own rules, such as "pressing this opens the door". After a build, your class appears in the Content Browser and you drag it into the level. Give it `@editable` fields and the devices it works with can be picked in the Details panel.

If you are building with entities (Scene Graph), inherit from `component` instead. `creative_device` fits best as the coordinator of existing devices such as buttons and timers.

## How to use it
Start with `OnBegin`. It is called when the game starts, and because it is `<suspends>` you can wait inside it with `Sleep` or `Await`. It is also the place to subscribe to events. Put cleanup in `OnEnd`.

This device removes the barrier of a gate 10 seconds after the start, and closes it again when a button is pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

gate_timer_device := class(creative_device):

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    CloseButton:button_device = button_device{}

    @editable
    OpenDelaySeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Subscribe before waiting, so the button works during the wait
        set Subscriptions = array{CloseButton.InteractedWithEvent.Subscribe(OnClosePressed)}
        Sleep(OpenDelaySeconds)
        Gate.Disable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnClosePressed(Agent:agent):void =
        Gate.Enable()
```

The subscription comes before `Sleep`, so presses during the 10 seconds before the gate opens are received too. In the opposite order they would be lost. The handler only closes the gate, though, so it still opens after 10 seconds even if someone pressed the button during the wait. `OnEnd` cancels the subscription so that an old one does not react a second time if `OnBegin` runs again ([subscription lifetime](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)).

### Working with players
`OnBegin` does not hand you a player. Get the participants with `GetPlayspace().GetPlayers()` (this needs `using { /Fortnite.com/Playspaces }`). It contains only the players on the island at that moment. To treat late joiners the same way, also subscribe to `GetPlayspace().PlayerAddedEvent()` ([players and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

### Moving the device itself
Use `TeleportTo[]` or `SetGlobalTransform` to move at once, and [MoveTo](MoveTo.md) to move over time. `TeleportTo[]` can fail, so you can handle a failed move in `else`. `SetGlobalTransform` does not report failure.

Two functions read the position, and they return different types. `GetTransform` uses `/UnrealEngine.com/Temporary/SpatialMath` (centimeters, X/Y/Z axes) and `GetGlobalTransform` uses `/Verse.org/SpatialMath` (Forward/Left/Up axes). They read the same place, so pick the one the receiving function needs.

### Marking devices with tags
`AddTag` puts a mark such as "in use" or "already opened" on a device at runtime. Check it with `ContainsTag[]`, or search for it with [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md).

One device can hold several tags of the same type. The `tag_key` returned by `AddTag` stands for the one instance you just added. `RemoveTag[Key]` removes only that one, and `RemoveAllTags[]` removes every tag of a type. Both fail when there is nothing to remove.

## Behavior and notes
- The build succeeds even if an `@editable` reference is left unassigned. When nothing reacts, check the Details panel first.
- Code started with `spawn` inside `OnEnd` may never run. Write the final cleanup directly in `OnEnd`, without waiting.
- With an empty array, `ContainsAllTags[]` succeeds and `ContainsAnyTag[]` fails. If you collect the types at runtime, decide first what an empty list should mean.
- To reach entities on the Scene Graph side, get the topmost one with `GetSimulationEntity[]` and go down from there. In v44.00 it succeeded inside `OnBegin`.

## Declaration
```verse
@predicts_compatible
# Inherit from this to create a custom creative device. Inherited classes will appear in the UEFN content browser the next time Verse compiles. Instances of your derived `creative_device` can then be placed in the island by dragging them from the content browser into the scene.
creative_device<native><public> := class<concrete>(creative_object_interface):
    # Override to add custom logic when the game experience begins.
    OnBegin<native_callable><public>()<suspends>:void = external {}

    # Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute.
    OnEnd<native_callable><public>():void = external {}

    # Returns the transform of the `creative_device` with units in cm.
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Teleports the `creative_device` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Gets the global transform of this device.
    GetGlobalTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Sets the global transform of this device.
    SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Shows this device in the world.
    Show<native><public>()<transacts>:void

    # Hides this device in the world.
    Hide<native><public>()<transacts>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<override><native><final>(Tag:tag)<transacts>:tag_key

    @available {MinUploadedAtFNVersion := 4300}
    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one tag of type `tag_type` is found on this device, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one of the types in `tag_types` is found on this device, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Functions
| Function | Description |
| --- | --- |
| `OnBegin` | Override to add custom logic when the game experience begins. |
| `OnEnd` | Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute. |
| `GetTransform` | Returns the transform of the `creative_device` with units in cm. |
| `TeleportTo` | Teleports the `creative_device` to the specified `Position` and `Rotation`. |
| [MoveTo](MoveTo.md) | Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state. |
| `GetGlobalTransform` | Gets the global transform of this device. |
| `SetGlobalTransform` | Sets the global transform of this device. |
| `Show` | Shows this device in the world. |
| `Hide` | Hides this device in the world. |
| `AddTag` | Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance. |
| `RemoveTag` | Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise. |
| `RemoveAllTags` | Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise. |
| `RemoveAllTagsExcept` | Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise. |
| `ContainsTag` | Succeeds if at least one tag of type `tag_type` is found on this device, fails otherwise. |
| `ContainsAllTags` | Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds. |
| `ContainsAnyTag` | Succeeds if at least one of the types in `tag_types` is found on this device, fails otherwise. Note that this means that if `tag_types` is empty this call fails. |
| `GetSimulationEntity` (extension) | Returns the simulation entity at the root of the experience. Fails in a context without a valid one. |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) (extension) | Generates every creative object that has a tag of the given type. |

## Related
- [Finding and placing devices](../../../uefn/04_Gameplay_Platform/DeviceReferenceAndLookup.md)
- [native_callable](../../../verse-language/native_callable.md)
