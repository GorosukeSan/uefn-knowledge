# Designing the accolades (XP) device

> Summary: For triggering `accolades_device`, which awards Battle Pass XP in an island, from Verse. How many devices to place for which actions, guidelines for frequency, and settings. From Verse you can only touch `Award` / `Enable` / `Disable` / `TestAwardEvent`.
> Applies to: UEFN v43.10 | Confidence: Official docs (device declarations are from the v43.10 digest)

## Problem / Background
- Epic adjusts the amount of XP for accolades after publishing. Awarding too much, or reusing one device, throws off the adjustment (official docs).
- From Verse you can only touch `Award(Agent)`, `Enable()`, `Disable()` and `TestAwardEvent` (a test event that fires only on unpublished islands). Amounts and conditions are set in the device settings (v43.10 digest declarations).

## Solution

### 1. One device per action (official docs)
- Place a separate `accolades_device` for each action. Do not trigger the same device from different actions.
- Place the device in the level and call `Award(Agent)` from Verse (if your setup does not inherit `creative_device`, find it by tag; [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)).

### 2. Frequency guidelines (official docs)
- Do not award more often than once per second. About once every 2 to 10 minutes on average is the guideline.
- Award several at once only at the end of the game.
- Include some that anyone can earn (playing a round to the end, completing the first objective).
- Example: a design that awarded "every time money increases by a fixed amount" came out to about once a minute, so the threshold was raised to lower the frequency. Estimate the frequency of the action from play logs before deciding the threshold.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# Award a dedicated accolade every few eliminations
elimination_accolade_device := class(creative_device):
    @editable
    Manager:elimination_manager_device = elimination_manager_device{}

    # One device used only for this action
    @editable
    Accolade:accolades_device = accolades_device{}

    # How many per award. Estimate the frequency from play logs
    @editable
    EliminationsPerAward:int = 3

    var Counts:[agent]int = map{}

    OnBegin<override>()<suspends>:void =
        EliminationSubscription := Manager.EliminationEvent.Subscribe(OnEliminated)
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        defer:
            EliminationSubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)

    OnEliminated(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            var Count:int = 1
            if (Previous := Counts[Agent]):
                set Count = Previous + 1
            if (Count >= EliminationsPerAward):
                Accolade.Award(Agent)
                set Count = 0
            if (set Counts[Agent] = Count) {}

    # Forget the count of a player who leaves
    OnPlayerRemoved(Gone:player):void =
        var Kept:[agent]int = map{}
        for (Agent->Count : Counts, Agent <> Gone):
            if (set Kept[Agent] = Count) {}
        set Counts = Kept
```

This calls `Award` every N eliminations instead of on each one. The accolade device is used only for eliminations and not shared with other actions. The count is `@editable`, so you can tune it from the logs.

### 3. Settings (official docs)
- XP Award is chosen by tier (Very Small to Very Large). The actual XP is decided by adjustment after publishing, and changing it requires republishing.
- Enabled During Phase is Gameplay Only. XP goes only to the player concerned.
- The standard sound effect plays when triggered (it cannot be lowered individually; section 6 of [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)).

## Anti-patterns
- Triggering one device from multiple actions.
- Awarding for every small per-second or per-occurrence action.

## Related
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
