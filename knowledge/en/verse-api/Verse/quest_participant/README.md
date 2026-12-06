# quest_participant

> Summary: An identity that joins quests and holds memberships. `agent_quest_participant` is a single agent; subclass `quest_participant` for any other identity, such as a team, and enroll its agents from `OnJoin` and `OnAbandon`. * A player: one participant per player, each owning its own quests. * A team: one participant for the team, so its members share a single membership. * The match: one participant every player in the game contributes to.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# An identity that joins quests and holds memberships. `agent_quest_participant` is a single agent; subclass `quest_participant` for any other identity, such as a team, and enroll its agents from `OnJoin` and `OnAbandon`.
# * A player: one participant per player, each owning its own quests.
# * A team: one participant for the team, so its members share a single membership.
# * The match: one participant every player in the game contributes to.
quest_participant<native><public> := class<abstract><unique><castable>:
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
