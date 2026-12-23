# changing_booth_device

> Summary: Allows players to change their outfit in game!
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Allows players to change their outfit in game!
changing_booth_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a `player` enters the changing booth device.
    PlayerEnterEvent<public>:listenable(player) = external {}

    # Signaled when a `player` exits the changing booth device.
    PlayerExitEvent<public>:listenable(player) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PlayerEnterEvent` | `PlayerEnterEvent<public>:listenable(player) = external {}` | Signaled when a `player` enters the changing booth device. |
| `PlayerExitEvent` | `PlayerExitEvent<public>:listenable(player) = external {}` | Signaled when a `player` exits the changing booth device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
