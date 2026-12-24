# Social (module)

> Summary: Tells you who a player came with, that is, the members of their party.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Social`

## How to use it
Get the party with `GetLocalParty()` and its members with `GetMemberMap()`. This succeeds when two players are in the same party.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Social }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

IsSameParty(A:player, B:player)<reads><decides>:void =
    A.GetLocalParty().GetMemberMap()[B]
```

Check before you assign teams, and friends can end up on the same side.

## Behavior and notes
- Someone who came alone is in a party of one, so the map is never empty.
- A party is not a team in the island. For teams, see [fort_team_collection](../../Fortnite/fort_team_collection/README.md).

## Functions
| Function | Description |
| --- | --- |
| `GetLocalParty` (extension) | Returns the player's party |

## Related
- [party_member_info](../party_member_info/README.md)
- [agent_group_interface](../../Verse/agent_group_interface/README.md)
- [Using teams as places and isolation units](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)
