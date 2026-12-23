# quest_reward.Preview

> Summary: Returns the memberships `Grant` would pay right now; runs no payout and fires nothing.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Returns the memberships `Grant` would pay right now; runs no payout and fires nothing.
Preview<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[](/Verse.org:)Progression.quest_membership
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Preview with one player's membership` → `preview=1 granted=0 calls=0`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Who(R:quest_reward, Members:[]quest_membership)<reads>:int =
    # 実際には付与せず、受け取る対象だけを調べる
    R.Preview(Members).Length
```
