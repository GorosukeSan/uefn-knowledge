# hiding_prop_device

> Summary: The hiding prop device can be used to give players a place to hide, or to allow players a special way to commence a Hidden Travel to another Hiding prop.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The hiding prop device can be used to give players a place to hide, or to allow players a special way to commence a Hidden Travel to another Hiding prop.
hiding_prop_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BeginPlayerHideEvent` | `BeginPlayerHideEvent<public>:listenable(player) = external {}` | Signaled when a player hides in this Hiding prop. |
| `EndPlayerHideEvent` | `EndPlayerHideEvent<public>:listenable(player) = external {}` | Signaled when a player stops hiding in this hiding prop. |
| `PlayerHiddenTravelEvent` | `PlayerHiddenTravelEvent<public>:listenable(tuple(player, hiding_prop_device)) = external {}` | Signaled when a hidden travel completes to another hiding prop. |
| `MaxNumberOfOccupants` | `var MaxNumberOfOccupants<public>:int = external {}` | This value maps to the 'Max Number Of Occupants' user option. Determines how many players can hide in this prop at one time. Modifying this value will not eject |
| `ShouldWobbleWhileHiding` | `var ShouldWobbleWhileHiding<public>:logic = external {}` | This value maps to the 'Should Wobble While Hiding' user option. Modifying this value will take effect the next time a player hides inside of this device. By de |
| `MaxHideTime` | `var MaxHideTime<public>:?float = external {}` | This value maps to the 'Max Hiding Time' user option. Sets a maximum amount of time a player can hide in the prop before being ejected. Setting this value to Fa |
| `BlockHideTime` | `var BlockHideTime<public>:float = external {}` | This value maps to the 'Block Hide Time' user option. When a player leaves the prop, this determines the amount of time another player must wait before they can |
| `HiddenTravelGroup` | `var HiddenTravelGroup<public>:?int = external {}` | This value maps to the 'Hidden Travel Group' user option. To make use of the hidden travel feature, you must assign this hiding prop to a Hidden Travel Group. M |
| `HiddenTravelTargetGroup` | `var HiddenTravelTargetGroup<public>:?int = external {}` | This value maps to the 'Hidden Travel Target Group' user option. Determines which group of hiding props can be targeted as a hidden travel destination. You can |
| `AttemptNoRepeatDestinations` | `var AttemptNoRepeatDestinations<public>:logic = external {}` | This value maps to the 'Attempt No Repeat Destinations' user option. If this is set to On, the prop will avoid sending a player to the previous hiding prop twic |
| `EnableHiddenTravel` | `var EnableHiddenTravel<public>:logic = external {}` | This value controls whether or not Hidden Travel is enabled or disabled Modifying this value will take effect the next time a player attempts a hidden travel. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable this device. When this device is enabled, it can be interacted with. |
| [Disable](Disable.md) | Disable this device. When this device is disabled, it cannot be interacted with. |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it's disabled. |
| [EjectHiddenPlayer](EjectHiddenPlayer.md) | Eject a specific player from this hiding prop. |
| [EjectAllHiddenPlayers](EjectAllHiddenPlayers.md) | Eject all players hiding in this hiding prop. Returns an array of all players that were ejected. |
| [HideNearbyPlayers](HideNearbyPlayers.md) | Hides all players within the provided meters of a hiding prop. Returns an array of all players that were hidden. This ev |
