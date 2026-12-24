# quest_membership
> Summary: One record of who takes part in which quest, and in what role.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
You get this from a successful `Join` on a [quest](../quest/README.md) and from the join and abandon events. You cannot create one yourself.

`Info` is not a copy but the live value. Calling `Membership.Info.SetReceive(false)` changes the role even after joining.

## How to use it
Collects only the players who will receive rewards from a quest.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

GetRewardedAgents(Quest:quest)<reads>:[]agent =
    if (Members := Quest.Collection.Quests[Quest]):
        for:
            Member : Members
            Member.Info.Receive?
            Participant := agent_quest_participant[Member.Participant]
        do:
            Participant.Agent
    else:
        array{}
```

## Declaration
```verse
# Record binding a quest to a participant with participation info.
quest_membership<native><public> := class<final><epic_internal>:
    # The quest this membership belongs to.
    Quest<native><public>:quest

    # The participant in this membership.
    Participant<native><public>:quest_participant

    # This membership's live participation info.
    Info<native><public>:quest_participant_info
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Quest` | `quest` | The joined quest. |
| `Participant` | `quest_participant` | The participant. |
| `Info` | `quest_participant_info` | How they take part. |

## Related
- [quest](../quest/README.md)
- [quest_collection](../quest_collection/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
