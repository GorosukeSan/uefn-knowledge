# vine_rail_device

> Summary: A grind rail that looks like a vine.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it instead of [grind_rail_device](../grind_rail_device/README.md) where a metal rail would look out of place, such as a forest or ruins. It works the same way, but has no function to change the color.

## How to use it
In this example, a hidden vine appears when a trigger fires and stays usable as a shortcut for 30 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hidden_vine_device := class(creative_device):

    @editable
    Vine:vine_rail_device = vine_rail_device{}

    @editable
    RevealTrigger:trigger_device = trigger_device{}

    @editable
    OpenSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        CloseVine()
        loop:
            RevealTrigger.TriggeredEvent.Await()
            Vine.Show()
            Vine.Enable()
            Sleep(OpenSeconds)
            CloseVine()

    # Never leave it invisible but rideable
    CloseVine():void =
        Vine.Hide()
        Vine.Disable()
```

By default, `Disable` does not drop people who are already grinding. To drop them at once, turn on *End Grinding on Disable*.

`Hide` and `Disable` are always called together, because with `Hide` alone players could still ride the invisible vine. Setting the initial state at the top of `OnBegin` means it does not depend on the editor settings.

If you care about people who are still riding, count them with `StartedGrindingEvent` and `EndedGrindingEvent` and close the vine at zero, as in the [grind_rail_device](../grind_rail_device/README.md) example.

## Declaration
```verse
# Used to create a customizable vine version of the Grind Rails.
vine_rail_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device, letting players grind on the vines.
    Enable<public>():void = external {}

    # Disables this device, preventing players from grinding on the vines.
    Disable<public>():void = external {}

    # Hides the track. Players can still grind on the track if it is enabled.
    Hide<public>():void = external {}

    # Make this track visible.
    Show<public>():void = external {}

    # Signaled when an `agent` starts grinding on this `vine_rail_device`.
    StartedGrindingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` starts grinding on this `vine_rail_device`.
    EndedGrindingEvent<public>:listenable(agent) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StartedGrindingEvent` | `listenable(agent)` | Sends the `agent` who started grinding. |
| `EndedGrindingEvent` | `listenable(agent)` | Sends the `agent` who stopped grinding. The "starts" in the digest comment is a mistake. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Lets players grind on the vine. |
| `Disable` | Stops players from grinding on the vine. |
| `Hide` | Hides the vine. It can still be used while enabled. |
| `Show` | Shows the vine. |
