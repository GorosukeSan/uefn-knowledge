# advanced_storm_controller_device

> Summary: A device that creates a battle royale-style storm with several phases, up to 50.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to shrink the play area step by step until players meet in one last spot. If shrinking once is enough, [basic_storm_controller_device](../basic_storm_controller_device/README.md) has fewer settings to fill in.

## How to use it
As placed, the storm runs through ten ready-made phases. To choose the location and timing of each phase, set *Use Custom Storm Phases* to *Yes* in the Details panel, place [advanced_storm_beacon_device](../advanced_storm_beacon_device/README.md)s and assign a phase to each. The beacon page also has an example that picks the final location at random.

This type has no functions or events of its own. `GenerateStorm` and the others are explained in the parent, [storm_controller_device](../storm_controller_device/README.md).

## Declaration
```verse
# Used to control a Battle Royale-style storm with up to 50 phases.
#
# Like `basic_storm_controller_device`s, you can use this storm to keep players inside a playable area, but unlike the `basic_storm_controller_device`, this device generates multiple storm phases. When used in conjunction with `advanced_storm_beacon_device`s, you can customize each phase of the storm by applying one or more beacons and setting customization options for the specific phase you assign to that beacon.
advanced_storm_controller_device<public> := class<concrete><final>(storm_controller_device):
```

## Related
- [storm_controller_device](../storm_controller_device/README.md)
- [advanced_storm_beacon_device](../advanced_storm_beacon_device/README.md)
