# basic_storm_controller_device

> Summary: A device that creates a storm with a single phase. It resizes once, from the initial radius to the final one.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to shrink the play area once toward the end of a match. If the storm should shrink several times or move between phases, use [advanced_storm_controller_device](../advanced_storm_controller_device/README.md).

## How to use it
Set the initial and final radius, the time before it starts to shrink and the damage in the Details panel. To create the storm from code, set *Generate Storm On Game Start* to *No* and call `GenerateStorm`.

This type has no functions or events of its own. The ones that create, remove and move the storm are in the parent, [storm_controller_device](../storm_controller_device/README.md), together with an example that changes the location on a signal.

## Declaration
```verse
# A simplified storm device that provides a way to create a single-phase storm and control its basic behaviors.
# To control multiple phases of the storm see `advanced_storm_controller_device`.
basic_storm_controller_device<public> := class<concrete><final>(storm_controller_device):
```

## Related
- [storm_controller_device](../storm_controller_device/README.md)
- [advanced_storm_controller_device](../advanced_storm_controller_device/README.md)
