# quest_reward.Grant

> Summary: Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the memberships `CanReceive` accepts, collapses duplicates and hands that set to `OnGrant`. A `CanGrant` refusal is the only error: nothing is delivered and the guard's own errors come back.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the memberships `CanReceive` accepts, collapses duplicates and hands that set to `OnGrant`.
# A `CanGrant` refusal is the only error: nothing is delivered and the guard's own errors come back.
Grant<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([](/Verse.org:)Progression.quest_membership, []quest_reward_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Grant with an empty array → Grant with two identical memberships side by side` → `grant=ok(0) granted=1 dup=ok(1)`

## Notes
- An error occurs only when `CanGrant` rejects the request, and in that case nothing is delivered.

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Give(R:quest_reward, Members:[]quest_membership)<transacts>:void =
    Result := R.Grant(Members)
    if (Received := Result.GetSuccess[]):
        Print("granted to {Received.Length}")
```
