# has_quest_rewards.CanReceive

> Summary: Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone. A refusal drops that membership from that reward's list and is not an error.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone.
# A refusal drops that membership from that reward's list and is not an error.
CanReceive<public>(Membership:(/Verse.org:)Progression.quest_membership, Reward:quest_reward)<reads>:result(void, []quest_reward_error) = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanReceive with one membership and Rw` → `default=ok`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Check(Q:has_quest_rewards, M:quest_membership, R:quest_reward)<reads>:logic =
    if (Q.CanReceive(M, R).GetSuccess[]):
        true
    else:
        false
```
