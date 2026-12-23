# has_quest_rewards.SetRewards

> Summary: Replaces the reward list; nothing is granted and no event fires.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Replaces the reward list; nothing is granted and no event fires.
SetRewards<native_callable><public>(InRewards:[]quest_reward)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rewards.Length before and after SetRewards` → `before=0 after=2 granted=0`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Reward(Q:has_quest_rewards, Rewards:[]quest_reward)<transacts>:void =
    Q.SetRewards(Rewards)
```
