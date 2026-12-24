# race_manager_device

> Summary: Runs a race over a set of checkpoints: the start, the laps and the finish.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for races that pass checkpoints in a fixed order. The device keeps track of the order and laps, so your code only decides when to start and what to do with finishers.

To time just the stretch between a start and a goal, two triggers are enough ([time attack sample](../../../uefn/06_Samples/TimeAttack.md)).

## How to use it
Place [race_checkpoint_device](../race_checkpoint_device/README.md) as the checkpoints. This example starts the race with a button, records the finishing order, gives first place a prize, and ends the race when everyone has finished or time runs out.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

race_host_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    RaceManager:race_manager_device = race_manager_device{}

    @editable
    WinnerGranter:item_granter_device = item_granter_device{}

    @editable
    TimeLimitSeconds:float = 300.0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            RaceManager.Begin()
            race:
                WaitForFinishers()
                Sleep(TimeLimitSeconds)
            RaceManager.End()

    # Collect finishers in order until nobody is left
    WaitForFinishers()<suspends>:void =
        var FinishOrder:[]agent = array{}
        loop:
            Finisher := RaceManager.RaceCompletedEvent.Await()
            set FinishOrder += array{Finisher}
            if (FinishOrder.Length = 1):
                WinnerGranter.GrantItem(Finisher)
            # Players on the island who have not finished yet
            Remaining := for (Player : GetPlayspace().GetPlayers(), not FinishOrder.Find[Player]):
                Player
            if (Remaining.Length = 0):
                break
```

The order is simply the order in which `RaceCompletedEvent` arrives. With the default settings, the race starts as soon as the game does. For this button-started example, set *Start Race On Game Start* to *No*. The number of laps is *Number Of Laps*, 1 by default.

The players still racing are looked up again at each finish, so the code does not keep waiting for someone who left.

Still, if the last racer stops playing or leaves before the goal, no further `RaceCompletedEvent` comes. The `race` against a time limit keeps the code from getting stuck there.

### Doing something every lap
`LapCompletedEvent` arrives for each lap, and `FirstLapCompletedEvent` also arrives for a person's first one. They send only the person, not the lap number. To show "final lap", count laps per person in an `[agent]int`.

## Behavior and notes
- `Begin` and `End` take no arguments, so this device cannot restart the race for one person.
- The person sent by `RaceBeganEvent` is the one who started the race, not a list of participants. To do something for everyone, use `GetPlayspace().GetPlayers()`.

## Declaration
```verse
# Used with the `race_checkpoint_device` to create more advanced racing modes.
race_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the race begins.
    # Sends the `agent` that started the race.
    RaceBeganEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` finishes the race.
    # Sends the `agent` that finished the race.
    RaceCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes their first lap.
    # Sends the `agent` that finished the lap.
    FirstLapCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes a lap.
    # Sends the `agent` that finished the lap.
    LapCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Begins the race.
    Begin<public>():void = external {}

    # Ends the race.
    End<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RaceBeganEvent` | `listenable(agent)` | Arrives when the race begins. Sends the `agent` who started it. |
| `RaceCompletedEvent` | `listenable(agent)` | Sends the `agent` who finished the race. |
| `FirstLapCompletedEvent` | `listenable(agent)` | Sends the `agent` who completed their first lap. |
| `LapCompletedEvent` | `listenable(agent)` | Sends the `agent` who completed a lap. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Begin` | Begins the race. |
| `End` | Ends the race. |
