# stat_creator_device

> Summary: Creates your own scoreboard stat, such as experience or gems collected. It can have levels and can be used as a win condition.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players compete on something other than eliminations or score. If one kind of points is enough, use [score_manager_device](../score_manager_device/README.md). To show a player's progress toward a goal on the HUD, [tracker_device](../tracker_device/README.md) is simpler.

*Scope* in the editor decides who owns the number: each player, each team, or the whole match. The functions you call depend on it.

| Owner | Functions |
| --- | --- |
| Player | `GetValue[Agent]`, `SetValue[Agent, …]` |
| Team | `GetValue[Team]`, `SetValue[Team, …]` |
| Match | `GetValueForMatch[]`, `SetValueForMatch[…]` |

## How to use it
There is no function to add, so read the value, add to it and set it. This example gives experience for eliminations and a reward on level up.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

experience_device := class(creative_device):

    # Leave Scope at Player (the default), and set Max Value (such as 100) and Max Level (such as 10)
    @editable
    Experience:stat_creator_device = stat_creator_device{}

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    @editable
    LevelReward:item_granter_device = item_granter_device{}

    @editable
    GainPerElimination:int = 30

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            EliminationManager.EliminationEvent.Subscribe(OnEliminated)
            Experience.LevelChangedEvent.Subscribe(OnLevelChanged)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEliminated(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            Gain(Eliminator)

    Gain(Agent:agent):void =
        if (Current := Experience.GetValue[Agent], Experience.SetValue[Agent, Current + GainPerElimination]):
            Print("Experience added")
        else:
            Print("Could not add. Check Scope and the requirements")

    OnLevelChanged(MaybeAgent:?agent, NewLevel:int):void =
        if (Agent := MaybeAgent?):
            LevelReward.GrantItem(Agent)
```

Both reading and setting can fail, so they are in one `if`. They fail when *Scope* does not match, or when the player does not meet the device's requirements such as team or class. If every call fails, check *Scope* first.

### With and without levels
*Max Value* has no limit by default. Left that way, the value only grows and the level never goes up. *Max Level* is also 1 by default, so change both.

With both set, each time the value reaches *Max Value* the level goes up by 1 and the value returns to 0, until *Max Level* is reached. The remainder carries over to the next level, so you do not need to write the carry yourself. Levels count from 1, not 0. With *Max Value* at 100 and *Max Level* at 10, setting 550 at level 1 gives level 6 and value 50 (v44.10). After *Max Level* is reached, the value stays at 0 whatever you set.

When several levels go up at once, `LevelChangedEvent` arrives once per level gained. Each one sends the final level (v44.10).

Without levels, the value stays between 0 and *Max Value*. With *Max Value* at 100, it stopped at 100 and `MaximumReachedEvent` arrived (v44.10).

Changing the level with `SetLevel` sets the value to 0, so set the level first and the value after it.

### Receiving changes
`ValueChangedEvent` and `LevelChangedEvent` send the player who caused the change (empty if none) and the new number. `MaximumReachedEvent` can decide a win. It arrives at *Max Value* without levels, or at *Max Level* with them.

## Behavior and notes
- Setting the same value again succeeds, but `ValueChangedEvent` did not arrive (v44.00).
- Setting 0 with `SetValue` makes the value 0, but `ValueChangedEvent` does not arrive (v44.10). It does arrive when a negative number becomes 0. If a display should change on a reset to 0, update it yourself after `SetValue`.
- While *Max Level* is at its default of 1, `SetLevel` succeeds but the level stays at 0 and no event arrives, even if *Max Value* is set (v44.10). Do not rely on success alone. Read the level again with `GetLevel`.
- With the default settings, even 1000000 was stored as it is and a negative value became 0 (v44.00). If you need a limit, set *Max Value* yourself.

## Declaration
```verse
# A device that generates a scoreboard stat that can be used by the game to determine Game End and Round End conditions.
# The stat can apply to individual players, teams, or everyone in the match. It can also generate a Level that will increment by 1 each time Value reaches *Max Value*, resetting Value to 0 when Level increments.
stat_creator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the stat changes Value.
    # Sends a tuple of the instigating `agent` (or `false` if none) and the new Value. Value increases to a maximum of *Max Value*. If the stat has not yet reached *Max Level* then Value will reset to 0 and Level will increment by 1.
    ValueChangedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Signaled when the stat changes Level.
    # Sends a tuple of the instigating `agent` (or `false` if none) and the new Level.
    LevelChangedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Signaled when an `agent` reaches the maximum stat value. This occurs when the stat reaches *Max Value* if the device has no levels, or *Max Level* if that option is set.
    # Sends the `agent` that caused the stat event that changed the level and the new level as an `int` .
    MaximumReachedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Returns stat Value for `Agent`.
    # Succeeds if *Scope* is set to *Player* and `Agent` passes the requirement checks on the device.
    GetValue<public>(Agent:agent)<transacts><decides>:int = external {}

    # Returns stat Value for `Team`.
    # Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
    GetValue<public>(Team:team)<transacts><decides>:int = external {}

    # Returns stat Value for the match.
    # Succeeds if *Scope* is set to *Match*.
    GetValueForMatch<public>()<transacts><decides>:int = external {}

    # Updates stat Value for `Agent`.
    # Succeeds if *Scope* is set to *Agent* and `Agent` passes the requirement checks on the device.
    # If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
    # If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
    # decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
    # and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
    SetValue<public>(Agent:agent, Value:int)<transacts><decides>:void = external {}

    # Updates stat Value for `Team`.
    # Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
    # If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
    # If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
    # decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
    # and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
    SetValue<public>(Team:team, Value:int)<transacts><decides>:void = external {}

    # Updates stat Value for the match.
    # Succeeds if *Scope* is set to *Match*.
    # If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
    # If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
    # decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
    # and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
    SetValueForMatch<public>(Value:int)<transacts><decides>:void = external {}

    # Returns stat Level for `Agent`.
    # Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Player*
    # and `Agent` passes the requirement checks on the device.
    GetLevel<public>(Agent:agent)<transacts><decides>:int = external {}

    # Returns stat Level for `Team`.
    # Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Team*
    # and the `Team` passes the requirement checks on the device.
    GetLevel<public>(Team:team)<transacts><decides>:int = external {}

    # Returns stat Level for the match.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match*.
    GetLevelForMatch<public>()<transacts><decides>:int = external {}

    # Updates stat Level for `Agent`.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*.
    # Altering stat Level will set `Agent`'s stat Value to 0.
    SetLevel<public>(Agent:agent, Level:int)<transacts><decides>:void = external {}

    # Updates stat Level for `Team`.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Team*.
    # Altering stat Level will set `Team`'s stat Value to 0.
    SetLevel<public>(Team:team, Level:int)<transacts><decides>:void = external {}

    # Updates stat Level for the match.
    # Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match* .
    # Altering stat Level will set the Match's stat Value to 0.
    SetLevelForMatch<public>(Level:int)<transacts><decides>:void = external {}

    # Returns the name for the stat that is generated by this Stat Creator.
    GetName<public>():string = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ValueChangedEvent` | `listenable(tuple(?agent, int))` | Arrives when the value changes. Sends the player who caused it (empty if none) and the new value. |
| `LevelChangedEvent` | `listenable(tuple(?agent, int))` | Arrives when the level changes. Sends the player who caused it (empty if none) and the new level. |
| `MaximumReachedEvent` | `listenable(tuple(?agent, int))` | Arrives when the stat reaches its maximum value, or maximum level if it has levels. Sends the player and the level. |

## Functions
| Function | Description |
| --- | --- |
| `GetValue` | Returns the value of a player or team. Fails if *Scope* or the requirements do not match. |
| `SetValue` | Sets the value of a player or team. Fails if *Scope* or the requirements do not match. |
| `GetLevel` | Returns the level of a player or team. |
| `SetLevel` | Sets the level of a player or team. The value returns to 0. |
| `GetValueForMatch` | Returns the value for the match. Fails unless *Scope* is *Match*. |
| `SetValueForMatch` | Sets the value for the match. Fails unless *Scope* is *Match*. |
| `GetLevelForMatch` | Returns the level for the match. |
| `SetLevelForMatch` | Sets the level for the match. The value returns to 0. |
| `GetName` | Returns the name of the stat. |

## Related
- [Classic device behavior notes](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
- [tracker_device, which shows a goal on the HUD](../tracker_device/README.md)
