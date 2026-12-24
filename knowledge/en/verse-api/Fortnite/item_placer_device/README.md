# item_placer_device

> Summary: Places pickup items in the world. Verse can only enable and disable it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when you only need an item lying in the world and your code does not need to know when it is picked up. It has no events, so if something should happen for the person who picks it up, choose [item_spawner_device](../item_spawner_device/README.md). To give an item directly to someone, use [item_granter_device](../item_granter_device/README.md).

## Declaration
```verse
# Allows pickup items to be placed in the world..
item_placer_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
