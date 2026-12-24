# advanced_storm_beacon_device

> Summary: A marker that adjusts one phase of a multi-phase storm. Place it together with an [advanced_storm_controller_device](../advanced_storm_controller_device/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Place one when you want to decide where and how a phase shrinks, as in "it always ends around the castle". A storm with a single phase does not need it.

Which phase it controls, the size and the timing are set in the Details panel. From Verse you can only move the beacon.

## How to use it
Before creating the storm, this example picks the final location at random from a list of candidates.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

random_final_circle_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Storm:advanced_storm_controller_device = advanced_storm_controller_device{}

    # The beacon for the last phase
    @editable
    FinalBeacon:advanced_storm_beacon_device = advanced_storm_beacon_device{}

    # Markers placed at the candidate locations
    @editable
    Candidates:[]creative_prop = array{}

    OnBegin<override>()<suspends>:void =
        StartTrigger.TriggeredEvent.Await()
        if:
            Center := Shuffle(Candidates)[0]
            FinalBeacon.TeleportTo[Center.GetTransform()]
        then:
            Storm.GenerateStorm()
```

On the beacon that you move, set *Phase* to the number of the last phase. The default is 1, and the size of phase 1 comes from the storm device, so *Storm Radius* on that beacon is not used. Leave *Movement Behavior* at its default, *Move to Beacon*.

Then change two settings on the storm device in the Details panel.

- Set *Use Custom Storm Phases* to *Yes*. With the default *No*, the storm uses its own ten phases instead of your beacons.
- Set *Generate Storm On Game Start* to *No*, because the example creates the storm from code.

Always move the beacon before calling `GenerateStorm`. A storm that already exists does not head for the new location.

`MoveTo` moves the beacon over time, but nobody needs to see that when you only change the destination, so `TeleportTo` is enough.

## Declaration
```verse
# Used in conjunction with `advanced_storm_controller_device` to customize individual storm phases.
advanced_storm_beacon_device<public> := class<concrete><final>(creative_device_base):
    # Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `advanced_storm_beacon_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Existing storms will not target the new location, but newly generated storms will.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `advanced_storm_beacon_device` to the specified `Transform` over the specified time, in seconds.
    # Existing storms will not target the new location, but newly generated storms will.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `TeleportTo` | Teleports the beacon. Applies to newly generated storms. |
| `MoveTo` | Moves the beacon over the given seconds. Applies to newly generated storms. |

## Related
- [storm_controller_device](../storm_controller_device/README.md)
