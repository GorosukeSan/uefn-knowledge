# party_member_info

> Summary: Information about one party member. It has no contents yet and only appears in the type that `GetLocalParty()` in [Social](../Social/README.md) returns (v44.10).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Social`

## How to use it
In `GetMemberMap()`, the keys are `agent`s and the values are this type. To see who is there, use the keys.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Social }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

PartyMembers(Player:player):[]agent =
    for (Member -> Info : Player.GetLocalParty().GetMemberMap()):
        Member
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4210}
# Per-member info for party members. Can be extended with additional fields in future versions.
party_member_info<native><public> := class<epic_internal>(member_info_interface):
```

## Related
- [Social](../Social/README.md)
- [agent_group_interface](../../Verse/agent_group_interface/README.md)
