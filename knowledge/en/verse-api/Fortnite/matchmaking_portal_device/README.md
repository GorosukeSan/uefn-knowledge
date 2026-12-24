# matchmaking_portal_device

> Summary: A portal that takes players to another island. Verse can only enable and disable it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to lead players from a lobby island to the island they play on, or on to the next island in a series. To move people within the same island, use [teleporter_device](../teleporter_device/README.md).

## How to use it
This portal stays closed until the final boss is beaten, and then opens the way to the next island.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

next_island_gate_device := class(creative_device):

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    Portal:matchmaking_portal_device = matchmaking_portal_device{}

    OnBegin<override>()<suspends>:void =
        Portal.Disable()
        Boss.DestroyEvent.Await()
        Portal.Enable()
```

The example only waits for the boss to be destroyed. Bring the boss out separately, as in the example of [overlord_spire_device](../overlord_spire_device/README.md).

Set the destination with the *Island Code* setting. Verse cannot change it. To offer a choice, place one portal per destination and enable only the one you need.

No event tells you who entered.

## Declaration
```verse
# Used to take players to different islands and to link experiences together.
matchmaking_portal_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the portal. |
| `Disable` | Disables the portal. |
