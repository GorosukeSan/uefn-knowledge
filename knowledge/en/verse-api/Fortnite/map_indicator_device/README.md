# map_indicator_device

> Summary: Shows markers and place names on the minimap and the overview map.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to put fixed places such as shops or bases on the map. The page of [beacon_device](../beacon_device/README.md) has a table for choosing between this, a visible beam in the world and a marker on a player. To build the map display itself in Verse, see [MapVerseApi](../../../uefn/03_UI_Presentation/MapVerseApi.md).

## How to use it
`Enable` and `Disable` show and hide the marker for everyone. To guide a single player, `ActivateObjectivePulse(Agent)` starts a pulse at that player's location pointing toward the device. This example points the player who reads a sign toward the shop for ten seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shop_guide_device := class(creative_device):

    @editable
    SignButton:button_device = button_device{}

    # The marker placed at the shop
    @editable
    ShopIndicator:map_indicator_device = map_indicator_device{}

    @editable
    GuideSeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{SignButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        spawn{Guide(Agent)}

    Guide(Agent:agent)<suspends>:void =
        ShopIndicator.ActivateObjectivePulse(Agent)
        Sleep(GuideSeconds)
        ShopIndicator.DeactivateObjectivePulse(Agent)
```

Stop the pulse yourself with `DeactivateObjectivePulse`. Because this includes a wait, the example uses `spawn` for each press, so other players can also ask for directions in the meantime. If the same player presses again while being guided, the pulse still ends ten seconds after the first press.

To show the pulse only to the player who pressed, turn off *Show Objective Pulse to Friendly Players* in the editor. It is on by default. Leave *Show Objective Pulse to Instigator Only* on, which is its default.

With `Enable` and `Disable` you can, for example, show a shop on the map only while it is open.

## Declaration
```verse
# Used to create custom points of interest and markers on the minimap and overview map.
map_indicator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates an objective pulse at `Agent`'s location pointing toward this device.
    ActivateObjectivePulse<public>(Agent:agent):void = external {}

    # Deactivates the objective pulse at `Agent`'s location.
    DeactivateObjectivePulse<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the marker. |
| `Disable` | Disables the marker. |
| `ActivateObjectivePulse` | Starts a pulse at the player's location pointing toward this device. |
| `DeactivateObjectivePulse` | Stops the pulse for the player. |

## Related
- [Map Verse API](../../../uefn/03_UI_Presentation/MapVerseApi.md)
