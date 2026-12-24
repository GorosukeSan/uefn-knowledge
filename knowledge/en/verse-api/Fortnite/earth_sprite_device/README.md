# earth_sprite_device

> Summary: Creates an Earth Sprite that takes a weapon and gives another weapon or item in return.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it as a trading spot where spare weapons may turn into better ones. In return, it gives a random legendary weapon or an item from the list you set.

## How to use it
This example resets everyone's trade count every 3 minutes so that they can trade again.

First, change how trades are counted. *Trade Limit* is 1 by default and *Add to Global Count* is *Yes*, so a single trade by one person uses up the limit for every Earth Sprite on the island. To allow one trade per person, set *Add to Global Count* to *No*.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

trade_refresh_device := class(creative_device):

    @editable
    Sprite:earth_sprite_device = earth_sprite_device{}

    @editable
    RefreshMessage:hud_message_device = hud_message_device{}

    @editable
    RefreshSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        loop:
            Sleep(RefreshSeconds)
            # Everyone's trade count is reset here
            Sprite.Enable()
            RefreshMessage.Show()
```

`Enable` turns the device on and also resets every trade count it is tracking. You can call it on a device that is already enabled just for the reset. To reset one person, use `EnableTradingForPlayer(Agent)`.

### Taking weapons without giving anything
After `DisableItemGranting`, it still takes weapons but gives nothing back. Together with `WeaponConsumedEvent`, that makes an altar such as "offer 10 weapons to open the door". For that, set *Trade Limit* to 0 (no limit). If it stays at 1, only one weapon is accepted.

## Behavior and notes
- By default it takes 10 seconds from handing over the weapon to receiving the item (*Grant Timer*). `WeaponConsumedEvent` arrives at the start and `GrantTimerCompletedEvent` when the time is up.
- `Hide` makes it invisible. To stop people from using it, call `Disable`.

## Declaration
```verse
# Use to create a sprite that players can trade in a weapon for a random legendary weapon or a custom item list.
earth_sprite_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device, and resets all trade counts the Sprite is tracking.
    Enable<override>():void = external {}

    # Disable the device.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers when a player gives the Earth Sprite a weapon.
    # Sends the triggering `agent`.
    WeaponConsumedEvent<public>:listenable(agent) = external {}

    # Triggers when the grant timer has completed.
    # Sends the triggering `agent`.
    GrantTimerCompletedEvent<public>:listenable(?agent) = external {}

    # Enable the device's ability to grant items.
    EnableItemGranting<public>():void = external {}

    # Disable the device's ability to grant items. Can still interact and consume weapons.
    DisableItemGranting<public>():void = external {}

    # Makes the Earth Sprite invisible.
    Hide<public>():void = external {}

    # Makes the Earth Sprite visible.
    Show<public>():void = external {}

    # Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
    EnableTradingForPlayer<public>(Agent:agent):void = external {}

    # Prevents the `agent` from trading.
    DisableTradingForPlayer<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `WeaponConsumedEvent` | `listenable(agent)` | Sends the person who gave it a weapon. |
| `GrantTimerCompletedEvent` | `listenable(?agent)` | Arrives when the grant timer finishes. Sends the person who started it, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables it and resets every trade count. |
| `Disable` | Disables it. |
| `IsEnabled` | Succeeds if it is enabled. |
| `EnableItemGranting` | Makes it give items in return. |
| `DisableItemGranting` | Stops giving items. It still takes weapons. |
| `Hide` | Makes it invisible. |
| `Show` | Makes it visible. |
| `EnableTradingForPlayer` | Lets the person trade and resets their count. |
| `DisableTradingForPlayer` | Prevents the person from trading. |
