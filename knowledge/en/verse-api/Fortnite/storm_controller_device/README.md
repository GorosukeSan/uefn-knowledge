# storm_controller_device

> Summary: The parent type for devices that create, remove and place storms. What you put on the island is one of the devices based on it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). In `@editable`, use one of these.

- [basic_storm_controller_device](../basic_storm_controller_device/README.md): a storm with a single phase. Enough when you just want the safe area to shrink.
- [advanced_storm_controller_device](../advanced_storm_controller_device/README.md): a storm with several phases. Combine it with [advanced_storm_beacon_device](../advanced_storm_beacon_device/README.md) to adjust each phase.

The functions and events on this page work the same on both.

## How to use it
Each time the trigger fires, this example rebuilds the storm at the next place.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

moving_storm_device := class(creative_device):

    @editable
    NextAreaTrigger:trigger_device = trigger_device{}

    @editable
    Storm:basic_storm_controller_device = basic_storm_controller_device{}

    # Markers placed where the storm should be centered
    @editable
    Centers:[]creative_prop = array{}

    OnBegin<override>()<suspends>:void =
        for (Center : Centers):
            NextAreaTrigger.TriggeredEvent.Await()
            if (Storm.TeleportTo[Center.GetTransform()]):
                Storm.DestroyStorm()
                Storm.GenerateStorm()
```

To create the storm from code, set *Generate Storm On Game Start* to *No* in the Details panel.

### Changing the center
Moving the device with `TeleportTo` or `MoveTo` does not send an existing storm to the new place. The new place is used from the next storm you create.

The order in the example, move, `DestroyStorm`, then `GenerateStorm`, is the one that moved the center when it was tried in November 2024 (section 4 of [Notes on classic devices](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)). The form that takes a `Transform` also copies the marker's rotation and scale to the device, so keep the marker at a scale of 1.

### Waiting for it to finish shrinking
`PhaseEndedEvent` arrives when the storm has finished resizing. Use it together with *On Finish Behavior* in the Details panel, which sets what happens after that.

## Declaration
```verse
# Base class for various specialized storm devices. See also: * `basic_storm_controller_device` * `advanced_storm_controller_device`
storm_controller_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when storm resizing ends. Use this with the *On Finish Behavior* option for better controls.
    PhaseEndedEvent<public>:listenable(tuple()) = external {}

    # Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`.
    GenerateStorm<public>():void = external {}

    # Destroys the storm.
    DestroyStorm<public>():void = external {}

    # Teleports the `storm_controller_device` to the specified `Position` and `Rotation`.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `storm_controller_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `storm_controller_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `storm_controller_device` to the specified `Transform` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PhaseEndedEvent` | `listenable(tuple())` | Signaled when storm resizing ends. Use it with the *On Finish Behavior* option. |

## Functions
| Function | Description |
| --- | --- |
| `GenerateStorm` | Generates the storm. *Generate Storm On Game Start* must be set to *No*. |
| `DestroyStorm` | Destroys the storm. |
| `TeleportTo` | Teleports the device. Existing storms do not follow; new ones use the new location. |
| `MoveTo` | Moves the device over the given seconds. Existing storms do not follow; new ones use the new location. |

## Related
- [Notes on classic devices](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
