# quest

> Summary: A completable goal with dynamic participation and terminal completion state. Participants join and abandon over time, each with its own `Contribute`, `Observe` and `Receive` info, and the quest completes once. * A mission system where every player in the game works toward one shared goal. * A tutorial quest line that guides a player through the mechanics of your game, one quest after another. * An achievement system where each player owns a quest and progresses toward it alone.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A completable goal with dynamic participation and terminal completion state. Participants join and abandon over time, each with its own `Contribute`, `Observe` and `Receive` info, and the quest completes once.
# * A mission system where every player in the game works toward one shared goal.
# * A tutorial quest line that guides a player through the mechanics of your game, one quest after another.
# * An achievement system where each player owns a quest and progresses toward it alone.
quest<native><public> := class<abstract>(objective):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Collection` | `var<private> Collection<native><public>:quest_collection` | The collection this quest belongs to; an archetype must name one. Write it with `SetCollection`. |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant joins this quest; sends the new `quest_membership`. |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant abandons this quest; sends the removed `quest_membership`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Join](Join.md) | Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` |
| [Abandon](Abandon.md) | Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own erro |
| [SetCollection](SetCollection.md) | Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires. |
| [CanJoin](CanJoin.md) | Succeeds if `Participant` may join this quest under `Info`; the default succeeds. Veto by returning errors. |
| [CanAbandon](CanAbandon.md) | Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the defau |
| [OnJoin](OnJoin.md) | Called when a participant joins this quest. |
| [OnAbandon](OnAbandon.md) | Called when a participant abandons this quest. |
| [OnComplete](OnComplete.md) | Called when this quest completes. |
