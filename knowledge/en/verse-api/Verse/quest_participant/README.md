# quest_participant
> Summary: A participant that joins quests. It can be one player, or a whole team treated as one.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
To enroll a player you need no subclass. Use `agent_quest_participant{Agent := Player}` as is.

Inherit from this class when a team should share one membership, or when you want to group the code that runs on joining.

## How to use it
A holder that creates one participant per player and reuses it.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

participant_book := class:
    var Participants:[agent]quest_participant = map{}

    GetParticipant(Player:agent)<transacts>:quest_participant =
        if (Existing := Participants[Player]):
            Existing
        else:
            NewParticipant := agent_quest_participant{Agent := Player}
            if (set Participants[Player] = NewParticipant) {}
            NewParticipant
```

The class is `<unique>`, so creating it again for the same person gives a different participant. A quest refuses a second participant for the same agent, and leaving needs the original one. Create one per person and always pass the same one.

## Behavior and notes
On joining, `OnJoin` is called after the quest's own. `OnAbandon` is called before the membership is removed, so the membership can still be read inside it.

`CompleteEvent` arrives once for each joined quest that completes. It carries a [quest_membership_complete_event_data](../quest_membership_complete_event_data/README.md), and `Membership.Quest` tells you which quest.

## Declaration
```verse
# An identity that joins quests and holds memberships. `agent_quest_participant` is a single agent; subclass `quest_participant` for any other identity, such as a team, and enroll its agents from `OnJoin` and `OnAbandon`.
# * A player: one participant per player, each owning its own quests.
# * A team: one participant for the team, so its members share a single membership.
# * The match: one participant every player in the game contributes to.
quest_participant<native><public> := class<abstract><unique><castable>:
    # Called after this participant has joined `Quest`.
    OnJoin<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void

    # Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped membership held.
    OnAbandon<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void

    # Called after a quest this participant is in has completed.
    OnComplete<native><native_callable><protected>(Quest:quest, Info:quest_participant_info, Reason:complete_objective_reason)<transacts>:void

    # Signaled when this participant joins a quest; sends the new `quest_membership`.
    JoinEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when this participant abandons a quest; sends the removed `quest_membership`.
    AbandonEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when a quest this participant is in completes.
    CompleteEvent<native><final><public>:listenable(quest_membership_complete_event_data) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `JoinEvent` | `listenable(quest_membership)` | Sent when this participant joins a quest. |
| `AbandonEvent` | `listenable(quest_membership)` | Sent when this participant leaves a quest. |
| `CompleteEvent` | `listenable(quest_membership_complete_event_data)` | Sent when a joined quest completes. |

## Functions
| Function | Description |
| --- | --- |
| `OnJoin`, `OnAbandon`, `OnComplete` | Called on joining, leaving and completion. Meant to be overridden. |

## Related
- [quest](../quest/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
- [quest_membership](../quest_membership/README.md)
