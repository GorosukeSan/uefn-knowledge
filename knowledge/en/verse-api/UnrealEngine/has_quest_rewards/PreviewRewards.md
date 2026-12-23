# has_quest_rewards.PreviewRewards

> Summary: Returns what `GrantRewards` would grant right now. A reward whose `CanGrant` refuses is omitted, and an empty list is a reward that pays nobody.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Returns what `GrantRewards` would grant right now.
# A reward whose `CanGrant` refuses is omitted, and an empty list is a reward that pays nobody.
PreviewRewards<final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[quest_reward][](/Verse.org:)Progression.quest_membership = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PreviewRewards with Rewards = [Rw]` → `preview=1 granted=0`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

CountRewards(Q:has_quest_rewards, Members:[]quest_membership)<reads>:int =
    # 報酬ごとの受取人の対応表
    Preview := Q.PreviewRewards(Members)
    Preview.Length
```
