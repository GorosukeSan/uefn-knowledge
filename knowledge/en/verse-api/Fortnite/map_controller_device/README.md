# map_controller_device
> Summary: A device that switches the map of players in a place, for example to a close-up of a smaller area.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to show only the current floor when a player enters a dungeon, for example. Set the area and look in the device options; Verse only decides who and when. To swap the picture or show different maps per player, use [map_layer](../map_layer/README.md).

## How to use it
Each press of the button toggles the map of that player between the close-up and the original.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

map_switch_device := class(creative_device):
    @editable
    SwitchButton:button_device = button_device{}

    @editable
    CloseUpMap:map_controller_device = map_controller_device{}

    # Players looking at the close-up
    var Viewers:[]agent = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            SwitchButton.InteractedWithEvent.Subscribe(OnPressed)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        if (Viewers.Find[Agent]):
            set Viewers = Viewers.RemoveAllElements(Agent)
            CloseUpMap.Deactivate(Agent)
        else:
            set Viewers += array{Agent}
            CloseUpMap.Activate(Agent)

    # Forget players who leave
    OnPlayerRemoved(Player:player):void =
        set Viewers = Viewers.RemoveAllElements(Player)
```

The button alone should switch the map here, so turn off both *Activate Automatically* and *Activate on Trigger* (activation by entering the area) in the Details panel. If either is on, some players get the close-up before they press the button, and `Viewers` no longer matches.

`Activate` and `Deactivate` affect one player when you pass an `Agent`, and everyone when you do not.

## Behavior and notes
### When several overlap
If several devices apply to a player, the one with the highest *Map Priority* option is visible. After `Deactivate` the next highest takes over, or the original map if there is none. Together with a Verse `map_layer`, the device counted like a layer with priority 0 (v44.00).

### Disable and Deactivate
`Deactivate` only ends the display for a player. `Disable` stops the device itself: it disappears for everyone and no longer activates when players enter.

### Size of the area
`SetCaptureBoxSize` takes **meters**, limited to 25 to 2500. Passing 5000 with centimeters in mind gives 2500 m (v44.00). It changes both the mapped area and the area that activates the device.

## Declaration
```verse
# Used to control the behavior of the map & minimap.
# Activation for a given `agent` can occur automatically via the device's *Activate Automatically* user option, by the `agent` entering and exiting the device's volume if using the *Activate on Trigger* user option, or via events from other devices or verse.
# When more than one map controller is activated for a given `agent`, the one with the highest *Map Priority* user option applies.
map_controller_device<public> := class<concrete><final>(creative_device_base):
    # Adds the map controller to the provided `Agent`'s map controller stack.
    # If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
    Activate<public>(Agent:agent):void = external {}

    # Adds the map controller to all `agent`s in the experience.
    # If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
    Activate<public>():void = external {}

    # Removes the map controller from the provided `Agent`'s map controller stack.
    # The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
    Deactivate<public>(Agent:agent):void = external {}

    # Removes the map controller from all `agent`s in the experience.
    # The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
    Deactivate<public>():void = external {}

    # Enables the device.
    # Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
    Enable<public>():void = external {}

    # Disables the device.
    # Disabling the device will deactivate it for all `agents` in the experience, turn off the trigger functionality, and prevent it from responding to events.
    Disable<public>():void = external {}

    # Sets the *Capture Box Size* (in meters).
    # *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
    # Value is clamped between `25.0` and `2500.0` meters.
    SetCaptureBoxSize<public>(Size:float):void = external {}

    # Returns the *Capture Box Size* (in meters).
    GetCaptureBoxSize<public>()<transacts>:float = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Activate` | Starts using this map. |
| `Deactivate` | Stops using this map and falls back to the next one. |
| `Enable` | Enables the device. |
| `Disable` | Stops the device and removes the map for everyone. |
| `SetCaptureBoxSize` | Sets the side length of the area in meters. |
| `GetCaptureBoxSize` | Returns the side length of the area in meters. |

## Related
- [Map Verse API](../../../uefn/03_UI_Presentation/MapVerseApi.md)
