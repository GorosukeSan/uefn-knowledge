# quest_participant

> Summary: An identity that joins quests and holds memberships. `agent_quest_participant` is a single agent; subclass `quest_participant` for any other identity, such as a team, and enroll its agents from `OnJoin` and `OnAbandon`. * A player: one participant per player, each owning its own quests. * A team: one participant for the team, so its members share a single membership. * The match: one participant every player in the game contributes to.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when this participant joins a quest; sends the new `quest_membership`. |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when this participant abandons a quest; sends the removed `quest_membership`. |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(quest_membership_complete_event_data) = external {}` | Signaled when a quest this participant is in completes. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnJoin](OnJoin.md) | Called after this participant has joined `Quest`. |
| [OnAbandon](OnAbandon.md) | Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped m |
| [OnComplete](OnComplete.md) | Called after a quest this participant is in has completed. |

## Specification (declarations)
- Editor record: the participant's `OnJoin` is called after the quest's `OnJoin` and before the collection's `OnJoin`. On completion the order is quest → participant → collection.
- Editor record: when the same participant joins 2 quests, their own array in `Participants` holds 2 items (`coll.participants=1(this=2)`).
- Editor record: on Abandon, that participant's key disappears from `Participants` (`coll.participants=0(this=-1)`).
