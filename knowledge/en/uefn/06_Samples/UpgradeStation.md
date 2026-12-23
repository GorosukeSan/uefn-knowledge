# Staged upgrades paid with points

> Summary: Use this for upgrades taken in order, with a different price and reward at each level.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
Keeping points and level in separate maps makes it easy to update or clear only one of them.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }

# Settings for one level. Upgrades go from top to bottom
upgrade_level := class<concrete>:
    @editable
    Cost:int = 10

    @editable
    Granter:item_granter_device = item_granter_device{}

# Progress per agent
upgrade_progress := struct:
    Points:int = 0
    Level:int = 0

upgrade_station_device := class(creative_device):

    @editable
    Levels:[]upgrade_level = array{}

    @editable
    EarnTrigger:trigger_device = trigger_device{}

    @editable
    UpgradeButton:button_device = button_device{}

    @editable
    ShortageMessage:hud_message_device = hud_message_device{}

    @editable
    MaxMessage:hud_message_device = hud_message_device{}

    @editable
    PointsPerEarn:int = 10

    var Progress:[agent]upgrade_progress = map{}

    OnBegin<override>()<suspends>:void =
        EarnSubscription := EarnTrigger.TriggeredEvent.Subscribe(OnEarn)
        UpgradeSubscription := UpgradeButton.InteractedWithEvent.Subscribe(OnUpgrade)
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)
        defer:
            EarnSubscription.Cancel()
            UpgradeSubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)

    GetProgress(Agent:agent)<transacts>:upgrade_progress =
        Progress[Agent] or upgrade_progress{}

    OnEarn(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Current := GetProgress(Agent)
            NewProgress := upgrade_progress:
                Points := Current.Points + PointsPerEarn
                Level := Current.Level
            if (set Progress[Agent] = NewProgress) {}

    OnUpgrade(Agent:agent):void =
        Current := GetProgress(Agent)
        if (Next := Levels[Current.Level]):
            if (TryLevelUp[Agent, Next.Cost]):
                Next.Granter.GrantItem(Agent)
            else:
                ShortageMessage.Show(Agent)
        else:
            MaxMessage.Show(Agent)

    # Pay points and go up one level, only if there are enough
    TryLevelUp(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetProgress(Agent)
        Current.Points >= Cost
        NewProgress := upgrade_progress:
            Points := Current.Points - Cost
            Level := Current.Level + 1
        set Progress[Agent] = NewProgress

    Forget(Leaving:player):void =
        var Rest:[agent]upgrade_progress = map{}
        for (Agent -> Value : Progress, Agent <> Leaving):
            if (set Rest[Agent] = Value) {}
        set Progress = Rest
```

### How it flows
1. Each time `EarnTrigger` fires, that agent gains points.
2. On a button press, the current level is used as an index to take the next setting from `Levels`.
3. If there is none, the agent is maxed; otherwise `TryLevelUp` spends the points.
4. Only on success does the `Granter` hand out the reward; if points are short, a message says so.

What differs per step (cost and reward) lives in an editor array, and how far each player has got lives in a per-player map. The code only ever deals with "the next step", so it stays the same however many steps you add.

### Explanation
#### Use the current level directly as the index of the next step
```verse
# fragment
        Current := GetProgress(Agent)
        if (Next := Levels[Current.Level]):
```
`Level` is the number of steps already done. At 0 the next step is `Levels[0]`; after the last one the index is out of range and `Levels[...]` fails. Array access is a failable expression, so no separate "is it max" comparison is needed ([array](../../verse-language/array.md)).

#### Keep points and level in one struct
```verse
# fragment
upgrade_progress := struct:
    Points:int = 0
    Level:int = 0
```
These two always change together (paying raises the level). One value written to the map in one step leaves no half-updated state. A `struct` is a value, so `Current` is a copy; to change it, build a new value and write it back with `set Progress[Agent]` ([struct](../../verse-language/struct.md)).

#### Define the starting value in the getter
```verse
# fragment
    GetProgress(Agent:agent)<transacts>:upgrade_progress =
        Progress[Agent] or upgrade_progress{}
```
Someone with no row gets `upgrade_progress{}` with all defaults. Earning and paying both start from the same value.

#### Give "maxed" and "not enough" their own else
```verse
# fragment
        if (Next := Levels[Current.Level]):
            if (TryLevelUp[Agent, Next.Cost]):
                Next.Granter.GrantItem(Agent)
            else:
                ShortageMessage.Show(Agent)
        else:
            MaxMessage.Show(Agent)
```
`if (Next := …, TryLevelUp[…]):` would be shorter, but with a single `else` you could not tell maxed from short of points. The messages differ, so it is nested. `GrantItem` sits in the body because a call that cannot be rolled back cannot appear in a condition.

#### Bundle paying and leveling inside a failable function
```verse
# fragment
    TryLevelUp(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetProgress(Agent)
        Current.Points >= Cost
```
If points are short it fails at the comparison and never reaches the write. The final `set Progress[Agent] = NewProgress` can fail, but a `<decides>` body is already a failure context, so it needs no `if`. If a caller adds a later condition that fails, payment and level are both rolled back ([decides](../../verse-language/decides.md)).

#### Leave no gap between reading the price and paying
`OnUpgrade` is not `<suspends>`, so it never waits midway. That is why the step you read into `Next` and the step `TryLevelUp` raises cannot drift apart. If you add a `Sleep` for an effect in between, assume the button can be pressed again while waiting: read the level again, or remember who is being processed and refuse them ([concurrency rules](../01_VerseLanguage/ConcurrencyRules.md)).

### How to place it
1. Place `upgrade_station_device`.
2. Set `EarnTrigger` (trigger_device that gives points) and `UpgradeButton` (button_device).
3. Add one element per level to `Levels` and set `Cost` and `Granter`.
4. Set `ShortageMessage` and `MaxMessage` to hud_message_devices.
5. Set `PointsPerEarn`.

### Variations
#### Show the next price
A message on press is simpler than changing the button text per player.

```verse
# fragment (in the shortage branch of OnUpgrade)
Print("Need: {Next.Cost} / Have: {Current.Points}")
```

`Print` is for checking only; use UI or a message device in the real game.

#### Keep levels between sessions
Make `upgrade_progress` a `class<final><persistable>` and store it in `weak_map(player, upgrade_progress)`. Get the key with `player[Agent]` and delete `Forget`, because a persistent `weak_map` cannot be iterated or replaced as a whole. Use the entry functions in [SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md).

## Anti-patterns
- Whether a granter replaces or adds items depends on its settings. Check in UEFN whether the previous level's item remains.
- The code does not re-grant items lost on elimination. If needed, call the `Granter` of the last level taken, `Levels[Current.Level - 1]`, on respawn (`Levels[Current.Level]` is the next level).
- Points and level last for the session only.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Buy with coins](ItemShop.md)
- [Arrays and maps](../01_VerseLanguage/MutabilityAndContainers.md)
- [Cleanup on player leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
