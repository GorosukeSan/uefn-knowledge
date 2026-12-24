# agent_quest_participant

> Summary: The class that represents one `agent`, such as a player or an NPC, as a participant in quests.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
`Join` on a [quest](../quest/README.md) does not take an `agent`; it takes a [quest_participant](../quest_participant/README.md). To enroll people one by one, create `agent_quest_participant{Agent := Player}` and pass it. Inherit from `quest_participant` yourself only when a whole team should be one participant.

Create it once per person. A second one counts as a different participant, so leaving a quest needs the same instance that joined. The [quest_participant sample](../quest_participant/README.md) keeps one for each person.

## How to use it
To find people from the quest side, cast a participant to this type and read `Agent`. You can use this example to decide whether to show a join button.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# Succeeds if this agent has joined the quest
HasJoined<public>(Quest:quest, Player:agent)<reads><decides>:void =
    Members := Quest.Collection.Quests[Quest]
    Matches := for:
        Member : Members
        Participant := agent_quest_participant[Member.Participant]
        Participant.Agent = Player
    do:
        Member
    Matches.Length > 0
```

Participants of other kinds, such as teams, fail the cast and are not counted.

## Declaration
```verse
# A quest participant backed by an agent.
agent_quest_participant<native><public> := class(quest_participant):
    # The agent this participant represents.
    Agent<native><public>:agent
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Agent` | `agent` | The person this participant stands for. Given when you create it. |

## Related
- [quest_membership](../quest_membership/README.md)
