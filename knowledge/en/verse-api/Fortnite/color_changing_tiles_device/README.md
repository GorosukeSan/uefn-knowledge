# color_changing_tiles_device

> Summary: Used to create a tile that changes colors when `agent`s interact with it.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to create a tile that changes colors when `agent`s interact with it.
color_changing_tiles_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device changes color.
    # Sends the `agent` that interacted with this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Resets this device to its initial settings.
    (/Fortnite.com/Devices/color_changing_tiles_device:)Reset<public>():void = external {}

    # Sets the color of the tile to `Agent`'s team color.
    (/Fortnite.com/Devices/color_changing_tiles_device:)SetTeam<public>(Agent:agent):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | Signaled when this device changes color. Sends the `agent` that interacted with this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
| [Reset](Reset.md) | Resets this device to its initial settings. |
| [SetTeam](SetTeam.md) | Sets the color of the tile to `Agent`'s team color. |

## Behavior in the editor
<!-- CHK:BEGIN -->
