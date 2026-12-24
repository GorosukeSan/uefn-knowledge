# Social.GetLocalParty

> Summary: Returns the party context for `InPlayer`. Filters by the simulation_entity owning this player. A player is always in a party of at least 1 (themselves).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Social`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4210}
# Returns the party context for `InPlayer`.
# Filters by the simulation_entity owning this player.
# A player is always in a party of at least 1 (themselves).
(InPlayer:player).GetLocalParty<native><public>()<reads>:agent_group_interface(party_member_info)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4210}` (usable in projects uploaded with v42.10 or later)
- Extension function: call `X.GetLocalParty(...)` on a value of `player`

## Behavior in the editor
- v44.00: `The player's GetLocalParty().GetMemberMap()` → `members=1 includesSelf=true`

## Example
```verse
using { /UnrealEngine.com/Social }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

PartySize(Player:player)<reads>:int =
    # Number of members in the player's party
    Player.GetLocalParty().GetMemberMap().Length
```
