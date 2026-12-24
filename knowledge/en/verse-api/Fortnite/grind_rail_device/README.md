# grind_rail_device

> Summary: A rail players can grind on. It reports when a grind starts and ends, and Verse can change its color.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to connect high or distant platforms with a line that players slide along. For a vine look, use [vine_rail_device](../vine_rail_device/README.md). It has the same functions and events, except for `SetRailColor`.

## How to use it
This example changes the rail color while someone is on it, so players can see from afar that it is in use.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

rail_in_use_device := class(creative_device):

    @editable
    Rail:grind_rail_device = grind_rail_device{}

    # Players on the rail now
    var Riders:[]agent = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Rail.SetRailColor(NamedColors.Green)
        set Subscriptions = array:
            Rail.StartedGrindingEvent.Subscribe(OnStarted)
            Rail.EndedGrindingEvent.Subscribe(OnEnded)
            # Also remove players who leave the island while grinding
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnEnded)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStarted(Agent:agent):void =
        set Riders += array{Agent}
        Rail.SetRailColor(NamedColors.Red)

    OnEnded(Agent:agent):void =
        set Riders = Riders.RemoveAllElements(Agent)
        if (Riders.Length = 0):
            Rail.SetRailColor(NamedColors.Green)
```

Several people can ride at once, so the color depends on the list of riders. Resetting it whenever one person gets off would make the rail look free while others are still on it.

The color applies when *Visual Style* is *Standard*, which is the default.

## Behavior and notes
- `Hide` only removes the visuals. If the rail stays enabled, players can still grind on it unseen. Call `Disable` too when it must not be used. [vine_rail_device](../vine_rail_device/README.md) has an example that reveals a hidden rail.
- `EndedGrindingEvent` arrives when the grind ends. The digest comment says "starts grinding", but that is a mistake: it repeats the sentence from `StartedGrindingEvent`.

## Declaration
```verse
# Used to create customizable Grind Rails.
grind_rail_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device, letting players grind on the rail.
    Enable<public>():void = external {}

    # Disables this device, preventing players from grinding on the rail.
    Disable<public>():void = external {}

    # Sets the color of the Grind Rail.
    SetRailColor<public>(Color:color):void = external {}

    # Hides the track. Players can still grind on the track if it is enabled.
    Hide<public>():void = external {}

    # Make this track visible.
    Show<public>():void = external {}

    # Signaled when an `agent` starts grinding on this `grind_rail_device`.
    StartedGrindingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` starts grinding on this `grind_rail_device`.
    EndedGrindingEvent<public>:listenable(agent) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StartedGrindingEvent` | `listenable(agent)` | Sends the `agent` who started grinding. |
| `EndedGrindingEvent` | `listenable(agent)` | Sends the `agent` who stopped grinding. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Lets players grind on the rail. |
| `Disable` | Stops players from grinding on the rail. |
| `SetRailColor` | Changes the rail color. |
| `Hide` | Hides the rail. It can still be used while enabled. |
| `Show` | Shows the rail. |
