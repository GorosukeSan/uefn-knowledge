# earth_sprite_device

> Summary: Use to create a sprite that players can trade in a weapon for a random legendary weapon or a custom item list.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Use to create a sprite that players can trade in a weapon for a random legendary weapon or a custom item list.
earth_sprite_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `WeaponConsumedEvent` | `WeaponConsumedEvent<public>:listenable(agent) = external {}` | Triggers when a player gives the Earth Sprite a weapon. Sends the triggering `agent`. |
| `GrantTimerCompletedEvent` | `GrantTimerCompletedEvent<public>:listenable(?agent) = external {}` | Triggers when the grant timer has completed. Sends the triggering `agent`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable the device, and resets all trade counts the Sprite is tracking. |
| [Disable](Disable.md) | Disable the device. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
| [EnableItemGranting](EnableItemGranting.md) | Enable the device's ability to grant items. |
| [DisableItemGranting](DisableItemGranting.md) | Disable the device's ability to grant items. Can still interact and consume weapons. |
| [Hide](Hide.md) | Makes the Earth Sprite invisible. |
| [Show](Show.md) | Makes the Earth Sprite visible. |
| [EnableTradingForPlayer](EnableTradingForPlayer.md) | Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite. |
| [DisableTradingForPlayer](DisableTradingForPlayer.md) | Prevents the `agent` from trading. |
