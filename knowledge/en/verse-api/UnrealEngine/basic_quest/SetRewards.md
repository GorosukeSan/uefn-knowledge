# basic_quest.SetRewards

> Summary: Writes `Rewards` and refreshes what this quest shows in the quest UI.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Writes `Rewards` and refreshes what this quest shows in the quest UI.
SetRewards<override><native><final>(InRewards:[]quest_reward)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Make Rewards two entries → Complete with fail (nothing should be given)` → `rewards=2 completeFail=0`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Reward(Q:basic_quest, Rewards:[]quest_reward)<transacts>:void =
    Q.SetRewards(Rewards)
```
