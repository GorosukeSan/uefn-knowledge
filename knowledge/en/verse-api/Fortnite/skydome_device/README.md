# skydome_device

> Summary: Changes the look of the sky, sun, clouds and fog. It is marked `@deprecated`, so do not use it on new islands.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
For new work, use [day_sequence_device](../day_sequence_device/README.md), which can also change the sky and light over time.

On islands that already have it, Verse can enable and disable it. Using the type name in code produces a deprecation warning.

## Declaration
```verse
@deprecated {Message := "This type is deprecated."}
# Controls how the sky looks, as well as giving you options for changing the sun, clouds, stars or other objects in the sky above your island. You can control the sun and moon, and add other atmospheric elements like stars, fog and clouds. You can change the color of your light source, and blend different colors for your island's sky to create the perfect atmosphere for your game.
skydome_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
