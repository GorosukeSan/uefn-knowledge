# changing_booth_device

> Summary: Allows players to change their outfit in game!
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Allows players to change their outfit in game!
changing_booth_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PlayerEnterEvent` | `PlayerEnterEvent<public>:listenable(player) = external {}` | Signaled when a `player` enters the changing booth device. |
| `PlayerExitEvent` | `PlayerExitEvent<public>:listenable(player) = external {}` | Signaled when a `player` exits the changing booth device. |
