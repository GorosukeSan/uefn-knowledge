# quest_collection

> Summary: The source of truth for quest participation. Home quests in one collection per scope: per player, per team or shared by the whole session. * Per player: each player's own quest log and achievements. * Per team: a team's missions, joined by a team participant. * Shared: one collection every participant joins for a server-wide goal.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The source of truth for quest participation. Home quests in one collection per scope: per player, per team or shared by the whole session.
# * Per player: each player's own quest log and achievements.
# * Per team: a team's missions, joined by a team participant.
# * Shared: one collection every participant joins for a server-wide goal.
quest_collection<native><public> := class<unique>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant joins any quest in this collection; sends the new `quest_membership`. |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant abandons any quest in this collection; sends the removed `quest_membership`. |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(quest_complete_event_data) = external {}` | Signaled once when a quest in this collection completes. |
| `Quests` | `var<private> Quests<native><public>:[quest][]quest_membership = external {}` | All memberships indexed by quest. |
| `Participants` | `var<private> Participants<native><public>:[quest_participant][]quest_membership = external {}` | All memberships indexed by participant. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnJoin](OnJoin.md) | Called when a participant joins a quest in this collection. Not called when `SetCollection` moves a quest in. |
| [OnAbandon](OnAbandon.md) | Called when a participant abandons a quest in this collection. Not called when `SetCollection` moves a quest out. |
| [OnComplete](OnComplete.md) | Called once when a quest in this collection completes. |
