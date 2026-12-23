# Time a run and keep each player's personal best

> Summary: For obstacle courses and races where the time is shown and the best one is saved. Place a start trigger and a goal trigger.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
The start time has to be kept per player, and a best time has to survive after the player leaves the island.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# After publishing, only add fields to this type
time_attack_record := class<final><persistable>:
    BestSeconds:float = 0.0

var TimeAttackRecords:weak_map(player, time_attack_record) = map{}

time_attack_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    var StartTimes:[player]float = map{}
    var Subscriptions:[]cancelable = array{}

    TimeText<localizes>(Seconds:int, Tenths:int, Hundredths:int):message = "Time {Seconds}.{Tenths}{Hundredths} s"
    BestText<localizes>(Seconds:int, Tenths:int, Hundredths:int):message = "New best {Seconds}.{Tenths}{Hundredths} s"

    OnBegin<override>()<suspends>:void =
        # Clear what a previous run may have left
        set StartTimes = map{}
        set Subscriptions = array:
            StartTrigger.TriggeredEvent.Subscribe(OnStart)
            GoalTrigger.TriggeredEvent.Subscribe(OnGoal)
            GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStart(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?], set StartTimes[Player] = GetSimulationElapsedTime()) {}

    OnGoal(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?], Started := StartTimes[Player]):
            Elapsed := GetSimulationElapsedTime() - Started
            # Touching the goal again records nothing
            Forget(Player)
            Report(Player, Elapsed)

    Report(Player:player, Elapsed:float):void =
        IsBest := logic{Player.IsActive[], IsNewBest[Player, Elapsed]}
        if (IsBest?, set TimeAttackRecords[Player] = time_attack_record{BestSeconds := Elapsed}) {}
        if:
            Total := Round[Elapsed * 100.0]
            Seconds := Quotient[Total, 100]
            Fraction := Mod[Total, 100]
            Tenths := Quotient[Fraction, 10]
            Hundredths := Mod[Fraction, 10]
        then:
            if (IsBest?):
                MessageDevice.Show(Player, BestText(Seconds, Tenths, Hundredths), ?DisplayTime := 3.0)
            else:
                MessageDevice.Show(Player, TimeText(Seconds, Tenths, Hundredths), ?DisplayTime := 3.0)

    # Succeeds with no record yet, or when faster than the record
    IsNewBest(Player:player, Elapsed:float)<reads><decides>:void =
        not SlowerThanRecord[Player, Elapsed]

    SlowerThanRecord(Player:player, Elapsed:float)<reads><decides>:void =
        Record := TimeAttackRecords[Player]
        Elapsed >= Record.BestSeconds

    Forget(Player:player):void =
        var Remaining:[player]float = map{}
        for (Key -> Value : StartTimes, Key <> Player):
            if (set Remaining[Key] = Value) {}
        set StartTimes = Remaining
```

### How it flows
1. At the start, remember that player's time in `StartTimes`.
2. At the goal, subtract, and forget the remembered time at once.
3. Save it if it beats the personal best, and show the result to the player.

The time of a run in progress belongs to this game only, while the best time must survive to the next play. Their lifetimes differ, so they are stored separately.

### Explanation
#### Separate the saved value from the running one
```verse
# fragment
time_attack_record := class<final><persistable>:
    BestSeconds:float = 0.0

var TimeAttackRecords:weak_map(player, time_attack_record) = map{}
```
A module-level `weak_map(player, ...)` is saved data and survives to the next play. `StartTimes` is an ordinary map on the device, so it does not. A saved type cannot have `var` fields, so changing a record means building a new value and storing the whole thing again ([weak_map](../../verse-language/weak_map.md)).

The float is wrapped in a type so that fields can be added later.

#### Forget the start time first at the goal
```verse
# fragment
            # Touching the goal again records nothing
            Forget(Player)
            Report(Player, Elapsed)
```
`Started := StartTimes[Player]` is a condition, so a goal after the removal does nothing. The same goes for someone who touches the goal without passing the start. Double recording is prevented without a dedicated `logic`.

#### Take "is it a new best" as a value before saving
```verse
# fragment
        IsBest := logic{Player.IsActive[], IsNewBest[Player, Elapsed]}
```
The result is used twice, for saving and for the message. Asking again after saving would compare the time with itself and answer "not a new best". So judge once, before writing, and keep it in a `logic` ([logic](../../verse-language/logic.md)).

`IsActive` comes first because using a player who has left as the key of saved data is a runtime error. Conditions are checked left to right, and after a failure the rest is not evaluated.

#### Treat "no record yet" as a new best too
```verse
# fragment
    IsNewBest(Player:player, Elapsed:float)<reads><decides>:void =
        not SlowerThanRecord[Player, Elapsed]
```
`SlowerThanRecord` succeeds only when there is a record and the time does not beat it. With no record, the lookup on its first line fails, so `not` turns that into success. "First run" and "faster" become one case without extra branches. An equal time does not update the record.

It writes nothing, so its specifiers are `<reads><decides>` ([decides](../../verse-language/decides.md)).

#### Write inside the condition
```verse
# fragment
        if (IsBest?, set TimeAttackRecords[Player] = time_attack_record{BestSeconds := Elapsed}) {}
```
`set Map[Key]` needs a failure context. Whether it is not a new best or the write cannot happen, the answer is "do nothing", so both go in one condition with an empty body instead of two levels. `set StartTimes[Player]` in `OnStart` has the same shape.

#### Turn the decimal into integers before showing it
```verse
# fragment
            Total := Round[Elapsed * 100.0]
            Seconds := Quotient[Total, 100]
            Fraction := Mod[Total, 100]
```
Inserting a float directly gives a long run of digits, so multiply by 100, round, and split into seconds and the remainder. The remainder is split into `Tenths` and `Hundredths` so that 5.05 seconds does not come out as "5.5". `Round`, `Quotient` and `Mod` can fail, so they are lined up under `if:`.

#### Measure by difference
Taking the difference of `GetSimulationElapsedTime` means no `loop` counting seconds. However many players run at once, only one time per player is kept. Events arrive per server update, so showing hundredths does not mean the timing is that precise ([order within a frame and Sleep](../01_VerseLanguage/FrameTimingAndSleep.md)).

### How to place it
1. Place this device in the level.
2. Put triggers at the start and the goal and assign them to `StartTrigger` and `GoalTrigger`.
3. Assign a HUD Message device to `MessageDevice`.

### Variations
#### Allow a retry
```verse
# fragment: add to the class and subscribe ResetTrigger in OnBegin (retry)
    @editable
    ResetTrigger:trigger_device = trigger_device{}

    OnReset(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?]):
            Forget(Player)
```
Add `ResetTrigger.TriggeredEvent.Subscribe(OnReset)` to the subscriptions. A trigger at the fall area then resets the timer.

#### Announce the fastest player present
```verse
# fragment: add to the class and call it at the end of Report; announces the fastest time of this session to everyone
    var SessionBest:?float = false

    LeaderText<localizes>(Player:player):message = "{Player} is now the fastest"

    CheckSessionBest(Player:player, Elapsed:float):void =
        Beaten := logic{Best := SessionBest?, Elapsed >= Best}
        if (not Beaten?):
            set SessionBest = option{Elapsed}
            MessageDevice.Show(LeaderText(Player), ?DisplayTime := 3.0)
```
This record is not saved and lasts for the current game only. Also add `set SessionBest = false` at the top of `OnBegin`, so an earlier record does not remain after a restart. Whether a `player` in a `message` shows up as a name has not been checked in UEFN. Showing both messages on one device may replace the personal time right away, so use a second `hud_message_device` if that matters.

## Anti-patterns
- Treating the saved type as freely changeable after publishing. Plan to only add fields. See [persistable type rules](../01_VerseLanguage/PersistableTypeRules.md).
- Adding many player `weak_map`s. There is a limit per island. See [choosing weak_map keys](../01_VerseLanguage/WeakMapScopes.md).

Verification: the sample and fragments are type-checked on v44.10. The standalone checker does not enforce the persistent variable limit. Behavior in UEFN, including persistence across sessions, is unverified.

## Related
- [Persistable type rules](../01_VerseLanguage/PersistableTypeRules.md)
- [Choosing weak_map keys](../01_VerseLanguage/WeakMapScopes.md)
