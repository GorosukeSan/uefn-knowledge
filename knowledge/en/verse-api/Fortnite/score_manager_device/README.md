# score_manager_device

> Summary: Adds points to a player's score. Verse can change the number of points before every award.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when the points should count as the island's standard score. For numbers that live only inside your game, such as combos or coins, an `[player]int` map in Verse is easier to raise and lower ([show each player their score on screen](../../../uefn/06_Samples/ScoreHud.md)).

## How to use it
Giving points takes two steps. `SetScoreAward` decides the points for the next award, and `Activate(Agent)` adds them to that player's score. `SetScoreAward` alone changes nobody's score.

This example gives different points for each target.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

score_target := class<concrete>:

    @editable
    Trigger:trigger_device = trigger_device{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    @editable
    Points:int = 10

    Setup():cancelable =
        Trigger.TriggeredEvent.Subscribe(OnHit)

    OnHit(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            GivePoints(Agent)

    # The next award is shared, so set it and award it together
    GivePoints(Agent:agent):void =
        ScoreManager.SetScoreAward(Points)
        ScoreManager.Activate(Agent)

target_range_device := class(creative_device):

    @editable
    Targets:[]score_target = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Target : Targets):
            Target.Setup()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
```

The device holds only one "next award", shared by everyone. That is why `GivePoints` sets it and calls `Activate` right after. With a wait such as `Sleep` in between, another player's points could overwrite it.

Each target is an object with its own points because the trigger's event does not say which target it was.

## Behavior and notes
- Use `SetScoreAward` to change the points. The digest describes `Increment` and `Decrement` as changing the next award by 1, but in v44.00, calling `Increment(Agent)` or `Decrement(Agent)` after setting 5 left `GetScoreAward()` at 5, and 5 points were awarded.
- `Reset(Agent)` returned the next award from 5 to its original 1, while the player's score stayed at 10 (v44.00).
- `Activate(Agent)` after `Disable(Agent)` gave no points (v44.00).
- `SetToAgentScore(Agent)` makes the next award equal to that player's current score. For a player with a score of 10, the next award became 10 (v44.00). For a "double your score" bonus, call `Activate` for the same player right after.
- When *Activating Team* is set to a specific team, use the overloads that take an `Agent`. That player's team decides whether the call is allowed.

## Declaration
```verse
# Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
score_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the this device reaches its maximum number of triggers as defined by *Times Can Trigger*.
    # Sends the `agent` who last triggered the device.
    MaxTriggersEvent<public>:listenable(agent) = external {}

    # Signaled when the this device awards points to an `agent`.
    # Sends the `agent` who received the points.
    ScoreOutputEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets this device to its original state.
    (/Fortnite.com/Devices/score_manager_device:)Reset<public>(Agent:agent):void = external {}

    # Resets this device to its original state.
    (/Fortnite.com/Devices/score_manager_device:)Reset<public>():void = external {}

    # Grant points to `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Grants points.
    Activate<public>():void = external {}

    # Increments the score quantity to be awarded by the next activation by `1`.
    Increment<public>(Agent:agent):void = external {}

    # Increments the score quantity to be awarded by the next activation by `1`.
    Increment<public>():void = external {}

    # Decrements the score quantity to be awarded by the next activation by `1`.
    Decrement<public>(Agent:agent):void = external {}

    # Decrements the score quantity to be awarded by the next activation by `1`.
    Decrement<public>():void = external {}

    # Sets the score to be awarded by the next activation to `Value`.
    SetScoreAward<public>(Value:int):void = external {}

    # Returns the score to be awarded by the next activation.
    GetScoreAward<public>()<transacts>:int = external {}

    # Sets the score to be awarded by the next activation to `Agent`'s current score.
    SetToAgentScore<public>(Agent:agent):void = external {}

    # Returns the current score for `Agent`.
    GetCurrentScore<public>(Agent:agent)<transacts>:int = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MaxTriggersEvent` | `listenable(agent)` | Signaled when the this device reaches its maximum number of triggers as defined by *Times Can Trigger*. Sends the `agent` who last triggered the device. |
| `ScoreOutputEvent` | `listenable(agent)` | Signaled when the this device awards points to an `agent`. Sends the `agent` who received the points. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Reset` | Resets this device to its original state. |
| `Activate` | Grant points to `Agent`. |
| `Increment` | Increments the score quantity to be awarded by the next activation by `1`. |
| `Decrement` | Decrements the score quantity to be awarded by the next activation by `1`. |
| `SetScoreAward` | Sets the score to be awarded by the next activation to `Value`. |
| `GetScoreAward` | Returns the score to be awarded by the next activation. |
| `SetToAgentScore` | Sets the score to be awarded by the next activation to `Agent`'s current score. |
| `GetCurrentScore` | Returns the current score for `Agent`. |

## Related
- [First player to reach the target score wins](../../../uefn/06_Samples/RoundScore.md)
