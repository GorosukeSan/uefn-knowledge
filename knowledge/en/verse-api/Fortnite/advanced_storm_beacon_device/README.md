# advanced_storm_beacon_device

> Summary: Used in conjunction with `advanced_storm_controller_device` to customize individual storm phases.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used in conjunction with `advanced_storm_controller_device` to customize individual storm phases.
advanced_storm_beacon_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [TeleportTo](TeleportTo.md) | Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`. Existing storms will not target |
| [MoveTo](MoveTo.md) | Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds. |
