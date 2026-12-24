# hiding_prop_device

> Summary: A prop players can hide inside. They can also travel to another prop while hidden.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for hide and seek or stealth games where players let enemies pass. There are two ways to hide: this device for fixed hiding spots, and [prop_o_matic_manager_device](../prop_o_matic_manager_device/README.md) when players turn into props themselves.

## How to use it
In this game of hide and seek, a patrol comes every 45 seconds. Everyone hiding is forced out, and nobody can enter the same spot for 5 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

patrol_check_device := class(creative_device):

    @editable
    HidingProps:[]hiding_prop_device = array{}

    @editable
    PatrolMessage:hud_message_device = hud_message_device{}

    @editable
    PatrolSeconds:float = 45.0

    OnBegin<override>()<suspends>:void =
        for (HidingProp : HidingProps):
            set HidingProp.MaxHideTime = false
            set HidingProp.BlockHideTime = 5.0
        loop:
            Sleep(PatrolSeconds)
            PatrolMessage.Show()
            for (HidingProp : HidingProps):
                HidingProp.EjectAllHiddenPlayers()
```

The user options are also fields you can change from Verse. `false` in `MaxHideTime` means no time limit. The example removes the limit because the patrol decides when people come out.

### Hiding people together at the start
`HideNearbyPlayers(5.0)` puts everyone within 5 meters into the prop and returns the players who were hidden. It never exceeds `MaxNumberOfOccupants`, which is 1 by default, so raise that first to hide a group. The length of the result tells you whether someone was left out.

### Traveling while hidden
You can connect props like a tunnel. Put the prop's own group number in `HiddenTravelGroup` and the destination group in `HiddenTravelTargetGroup`, and set `EnableHiddenTravel` to `true`. To travel back and forth, put the same number in both fields on every prop.

`PlayerHiddenTravelEvent` tells you when the trip is complete. It sends the person together with a prop.

## Behavior and notes
- While someone is inside, the prop wobbles and makes sounds that give them away. Set `ShouldWobbleWhileHiding` to `false` to keep it still, starting with the next person who hides.
- Lowering `MaxNumberOfOccupants` does not push out anyone already hiding. Shortening `MaxHideTime` does push out people who are now over the limit.
- `EjectHiddenPlayer[Player]` fails if that person could not be ejected.

## Declaration
```verse
# The hiding prop device can be used to give players a place to hide, or to allow players a special way to commence a Hidden Travel to another Hiding prop.
hiding_prop_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable this device.
    #  When this device is enabled, it can be interacted with.
    Enable<override>():void = external {}

    # Disable this device.
    #  When this device is disabled, it cannot be interacted with.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Eject a specific player from this hiding prop.
    EjectHiddenPlayer<public>(Player:player)<transacts><decides>:void = external {}

    # Eject all players hiding in this hiding prop.
    #  Returns an array of all players that were ejected.
    EjectAllHiddenPlayers<public>():[]player = external {}

    # Hides all players within the provided meters of a hiding prop.
    #  Returns an array of all players that were hidden.
    #  This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
    HideNearbyPlayers<public>(DistanceInMeters:float):[]player = external {}

    # Signaled when a player hides in this Hiding prop.
    BeginPlayerHideEvent<public>:listenable(player) = external {}

    # Signaled when a player stops hiding in this hiding prop.
    EndPlayerHideEvent<public>:listenable(player) = external {}

    # Signaled when a hidden travel completes to another hiding prop.
    PlayerHiddenTravelEvent<public>:listenable(tuple(player, hiding_prop_device)) = external {}

    # This value maps to the 'Max Number Of Occupants' user option.
    #  Determines how many players can hide in this prop at one time.
    #  Modifying this value will not eject any players who are currently hiding, but will otherwise take effect immediately.
    var MaxNumberOfOccupants<public>:int = external {}

    # This value maps to the 'Should Wobble While Hiding' user option.
    #  Modifying this value will take effect the next time a player hides inside of this device.
    #  By default, the prop alerts other players with sound and animation that a player is hiding in the prop. Set this to Off to disable these effects.
    var ShouldWobbleWhileHiding<public>:logic = external {}

    # This value maps to the 'Max Hiding Time' user option.
    #  Sets a maximum amount of time a player can hide in the prop before being ejected.
    #  Setting this value to False will disable any limit to how long a player can hide.
    #  Modifying this value will instantly take effect, if any players hiding are now exceeding the Max Hiding time, they will be immediately ejected.
    var MaxHideTime<public>:?float = external {}

    # This value maps to the 'Block Hide Time' user option.
    #  When a player leaves the prop, this determines the amount of time another player must wait before they can hide in the prop.
    #  Modifying this value will not affect any player who is currently blocked from hiding, but will affect all players who eject from the hiding prop after it has been modified.
    var BlockHideTime<public>:float = external {}

    # This value maps to the 'Hidden Travel Group' user option.
    #  To make use of the hidden travel feature, you must assign this hiding prop to a Hidden Travel Group.
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    #  Leaving this value unset will make it so other hiding_prop_device are ineligible to travel to this one.
    var HiddenTravelGroup<public>:?int = external {}

    # This value maps to the 'Hidden Travel Target Group' user option.
    #  Determines which group of hiding props can be targeted as a hidden travel destination.
    #  You can set this to the same value as the Hidden Travel Group option, or if you have multiple groups of hiding props you can target a different group.
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    #  Leaving this value unset means that this hiding_prop_device will not be able to cause a Hidden Travel when players hide inside of it.
    var HiddenTravelTargetGroup<public>:?int = external {}

    # This value maps to the 'Attempt No Repeat Destinations' user option.
    #  If this is set to On, the prop will avoid sending a player to the previous hiding prop twice in a row, unless there is no other hiding prop available.
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    #  Leaving this value unset means that this hiding_prop_device will not be able to initiate hidden travel.
    var AttemptNoRepeatDestinations<public>:logic = external {}

    # This value controls whether or not Hidden Travel is enabled or disabled
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    var EnableHiddenTravel<public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeginPlayerHideEvent` | `listenable(player)` | Sends the player who started hiding. |
| `EndPlayerHideEvent` | `listenable(player)` | Sends the player who stopped hiding. |
| `PlayerHiddenTravelEvent` | `listenable(tuple(player, hiding_prop_device))` | Sends the player and a prop when a hidden travel completes. |
| `MaxNumberOfOccupants` | `int` | How many players can hide at once. Lowering it does not push anyone out. |
| `ShouldWobbleWhileHiding` | `logic` | Whether the prop wobbles and makes sounds while someone hides. |
| `MaxHideTime` | `?float` | How many seconds a player can hide. `false` removes the limit. |
| `BlockHideTime` | `float` | Seconds before another player can hide after someone leaves. |
| `HiddenTravelGroup` | `?int` | The prop's group number. With `false`, other props cannot travel here. |
| `HiddenTravelTargetGroup` | `?int` | The destination group. With `false`, players cannot travel from here. |
| `AttemptNoRepeatDestinations` | `logic` | Whether to avoid the previous prop when another destination exists. |
| `EnableHiddenTravel` | `logic` | Whether hidden travel is enabled. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables it, so players can hide. |
| `Disable` | Disables it, so players cannot hide. |
| `IsEnabled` | Succeeds if it is enabled. |
| `EjectHiddenPlayer` | Ejects the player. Fails if they could not be ejected. |
| `EjectAllHiddenPlayers` | Ejects everyone and returns them. |
| `HideNearbyPlayers` | Hides everyone within the distance in meters and returns them. |
