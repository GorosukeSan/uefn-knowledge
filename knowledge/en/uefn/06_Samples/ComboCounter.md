# Count combos and break them after a pause

> Summary: Use this to count successes in a row per player and end the combo when too much time passes since the last one. It also returns a score multiplier.
> Applies to: UEFN v44.10

## Problem / Background
If every success starts its own "break in 4 seconds" timer, the first timer ends the combo even though later successes should have extended it. The wait has to be measured again from the last success, separately for each player.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# One player's running combo. Dropped when it breaks; the next one is new
combo_state := class<unique>:
    var Count:int = 0
    # Breaks if there is no success by this time
    var Deadline:float = 0.0

# One on the parent entity of the buttons. Counts combos per player
combo_counter_component<public> := class<final_super>(component):
    # Breaks when this many seconds pass since the last success
    @editable
    WindowSeconds<public>:float = 4.0

    # The multiplier goes up every this many successes
    @editable
    HitsPerStep<public>:int = 5

    @editable
    BonusPerStep<public>:float = 0.5

    @editable
    MaxMultiplier<public>:float = 3.0

    BrokenSignal:event(tuple(player, int)) = event(tuple(player, int)){}

    var States:[player]combo_state = map{}
    var Subscriptions:[]cancelable = array{}

    # Tells whose combo broke and at what count
    BrokenEvent<public>():listenable(tuple(player, int)) =
        BrokenSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set States = map{}
        (super:)OnEndSimulation()

    # Call on every success. Returns the count after adding
    AddSuccess<public>(Player:player):int =
        NewDeadline := GetSimulationElapsedTime() + WindowSeconds
        if (State := States[Player]):
            set State.Count += 1
            set State.Deadline = NewDeadline
            State.Count
        else:
            NewState := combo_state{Count := 1, Deadline := NewDeadline}
            if (set States[Player] = NewState) {}
            spawn{WaitForBreak(Player, NewState)}
            1

    GetCount<public>(Player:player)<transacts>:int =
        States[Player].Count or 0

    # Multiplier for points. 1.0 for a player without a combo
    GetMultiplier<public>(Player:player)<transacts>:float =
        if (Steps := Quotient[GetCount(Player), HitsPerStep]):
            Min(1.0 + BonusPerStep * Steps, MaxMultiplier)
        else:
            1.0

    # Breaks it right away. Can also be called on a miss or an elimination
    BreakCombo<public>(Player:player):void =
        if (State := States[Player]):
            Forget(Player)
            BrokenSignal.Signal((Player, State.Count))

    # Sleep until the deadline; if it has moved by then, sleep for the rest
    WaitForBreak(Player:player, State:combo_state)<suspends>:void =
        loop:
            Remaining := State.Deadline - GetSimulationElapsedTime()
            if (Remaining <= 0.0):
                break
            Sleep(Remaining)
        # Do nothing if this combo was dropped during the sleep
        if (Current := States[Player], Current = State):
            BreakCombo(Player)

    Forget(Player:player):void =
        var Kept:[player]combo_state = map{}
        for (Key -> Value : States, Key <> Player):
            if (set Kept[Key] = Value) {}
        set States = Kept

# Put on a button entity together with an interactable_component
combo_button_component<public> := class<final_super>(component):
    @editable
    BasePoints<public>:int = 10

    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[interactable_component]):
            set Subscriptions = array{Interactable.SucceededEvent.Subscribe(OnSucceeded)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnSucceeded(Agent:agent):void =
        if:
            Player := player[Agent]
            Parent := Entity.GetParent[]
            Combo := Parent.GetComponent[combo_counter_component]
        then:
            Count := Combo.AddSuccess(Player)
            Multiplier := Combo.GetMultiplier(Player)
            if (Points := Round[BasePoints * Multiplier]):
                Print("{Count} combo, {Multiplier}x, {Points} points")
```

### How it flows
1. When a button interaction succeeds, `combo_button_component` calls `AddSuccess` on the parent.
2. `AddSuccess` adds one to the count and moves the `Deadline` to `WindowSeconds` from now.
3. Only the first success of a combo spawns `WaitForBreak`, which sleeps until the deadline and sleeps again if it has moved.
4. Once the deadline has passed, `BreakCombo` drops the combo and signals `BrokenEvent`.
5. The caller decides the points from the new count and the multiplier returned by `GetMultiplier`.

`combo_counter_component` only decides how many in a row and what multiplier. What counts as a success and how many points it gives belong to the caller. Eliminating an enemy, taking a coin or hitting a target all work the same way: call `AddSuccess`.

If you want players to wait after using something, pick the opposite mechanism, [Give each player their own cooldown on a button](CooldownPerPlayer.md).

### Explanation
#### Each success only moves the deadline
```verse
        if (State := States[Player]):
            set State.Count += 1
            set State.Deadline = NewDeadline
            State.Count
```
Spawning a "break in 4 seconds" task on every success would let the first task end a combo that later successes had extended. Here there is one waiting task per combo, and it shares the deadline.

`combo_state` is a `class`, so it is a reference. Changing the `State` taken from the map is visible to the sleeping `WaitForBreak`, and there is no need to write it back to the map ([class](../../verse-language/class.md)).

#### Recalculate what is left after waking up
```verse
        loop:
            Remaining := State.Deadline - GetSimulationElapsedTime()
            if (Remaining <= 0.0):
                break
            Sleep(Remaining)
```
If there was a success during the sleep, the deadline is further away by the time the task wakes. It subtracts again and sleeps only for the rest. If nothing moved, the remainder is zero or less and the loop ends.

You could also send an `event` on each success and `race` it against `Sleep`. Storing a time has the advantage that a success arriving while nobody awaits is not lost, because `Signal` is not queued ([Semantics of event and task](../01_VerseLanguage/EventAndTaskSemantics.md)).

#### Check that it is still the same combo before breaking it
```verse
        if (Current := States[Player], Current = State):
            BreakCombo(Player)
```
While the task sleeps, `BreakCombo` may have ended the combo and a new one may have started. Checking only that `States[Player]` exists would let the old task end the new combo.

`combo_state` is `<unique>`, so `=` tells whether it is the same instance ([unique](../../verse-language/unique.md)). Players who left, and everything after the component has ended, are no longer in the map and fail this condition, so no separate signal is needed to stop sleeping tasks.

#### Split the first success from the rest with else
```verse
        else:
            NewState := combo_state{Count := 1, Deadline := NewDeadline}
            if (set States[Player] = NewState) {}
            spawn{WaitForBreak(Player, NewState)}
            1
```
There is only one reason for the condition to fail, "no combo yet", so `else` can be the first success. An `if` is an expression, and the count on the last line of either branch becomes the return value of `AddSuccess`.

The map is written before `spawn`. A spawned task runs on the spot until its first wait, so even with `WindowSeconds` at 0 the combo is registered by the time it breaks ([spawn](../../verse-language/spawn.md)).

#### Compute the multiplier from the count
```verse
        if (Steps := Quotient[GetCount(Player), HitsPerStep]):
            Min(1.0 + BonusPerStep * Steps, MaxMultiplier)
        else:
            1.0
```
A stored multiplier would have to be updated both when the combo grows and when it breaks. Computing it from the count every time cannot drift. With the defaults, 5 in a row gives 1.5x, 10 gives 2x, and the cap is 3x.

`Quotient[]` fails when `HitsPerStep` is 0. The `else` then returns 1.0, so points are still awarded with a wrong setting ([Quotient](../../verse-api/Verse/Verse/README.md)).

`GetCount` and `GetMultiplier` are `<transacts>`, so they can be called from an `if` condition, for example "if there are 10 or more in a row".

#### Remove first, then signal
```verse
        if (State := States[Player]):
            Forget(Player)
            BrokenSignal.Signal((Player, State.Count))
```
If a receiver calls `AddSuccess` right there, it starts a new combo from one. Signaling first would let `Forget` erase what was just added. `State` is still at hand after the removal, so the final count can be passed along.

A leaving player only goes through `Forget`, with no signal, so no sound or display is triggered for someone who is gone.

#### An elimination does not change whose combo it is
The map is keyed by `player`, so the combo survives a respawn with a new body. Time does not stop, though: if `WindowSeconds` passes before the player is back, it breaks. To break it at the elimination itself, call `BreakCombo`.

### How to place it
1. Create a parent entity and add `combo_counter_component`.
2. Under it, create button entities with a mesh, `basic_interactable_component` and `combo_button_component`.
3. Keep the buttons direct children, because the code only looks one level up with `GetParent`.
4. Set `WindowSeconds` to how long to wait for the next success.
5. Shape the multiplier with `HitsPerStep`, `BonusPerStep` and `MaxMultiplier`.

### Variations
#### React when a combo breaks
```verse
# Another component on the same entity. Cancel in OnEndSimulation
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Combo := Entity.GetComponent[combo_counter_component]):
            set Subscriptions = array{Combo.BrokenEvent().Subscribe(OnBroken)}

    OnBroken(Player:player, Count:int):void =
        if (Count >= 10):
            Print("Ended at {Count} combo")
```
An event carrying a two-value `tuple` can be handled by a function with two parameters.

#### Break it at once on a miss
```verse
# Call this from a wrong target, for example
    OnMissed(Agent:agent):void =
        if:
            Player := player[Agent]
            Parent := Entity.GetParent[]
            Combo := Parent.GetComponent[combo_counter_component]
        then:
            Combo.BreakCombo(Player)
```
Calling it for a player without a combo does nothing and sends no signal.

#### Keep the longest combo
```verse
# Add to combo_counter_component
    var BestCounts:[player]int = map{}

    RecordBest(Player:player, Count:int):void =
        if (Count > (BestCounts[Player] or 0)):
            if (set BestCounts[Player] = Count) {}
```
Call `RecordBest(Player, State.Count)` before `Forget(Player)` in `BreakCombo`. `Forget` runs every time a combo breaks, so do not clear the record there. Subscribe a separate function to `PlayerRemovedEvent` to drop the record of a player who left.

## Anti-patterns
- Expecting the points on screen. This sample only logs them; pass them to an entry point such as `AddScore` in [Show each player their score on screen](ScoreHud.md).
- Relying on the exact moment of the break. `Sleep` returns on the update after the time has passed, so the combo ends slightly after the deadline ([Same-frame processing order and when to use Sleep](../01_VerseLanguage/FrameTimingAndSleep.md)).
- Assuming `Round[]` always rounds a half up. It rounds exactly 0.5 to the even side ([Round](../../verse-api/Verse/Verse/Round.md)).
- Carrying combos into the next round by accident. Call `BreakCombo` for everyone when the round changes if each round should start from zero.

## Related
- [Give each player their own cooldown on a button](CooldownPerPlayer.md)
- [Invalidate old tasks with a serial number](../01_VerseLanguage/SpawnGenerationGuard.md)
- [Show each player their score on screen](ScoreHud.md)
