# color_changing_tiles_device

> Summary: Used to create a tile that changes colors when `agent`s interact with it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create a tile that changes colors when `agent`s interact with it.
color_changing_tiles_device<public> := class<concrete><final>(creative_device_base):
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
