# quest

> Summary: A completable goal with dynamic participation and terminal completion state. Participants join and abandon over time, each with its own `Contribute`, `Observe` and `Receive` info, and the quest completes once. * A mission system where every player in the game works toward one shared goal. * A tutorial quest line that guides a player through the mechanics of your game, one quest after another. * An achievement system where each player owns a quest and progresses toward it alone.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# A completable goal with dynamic participation and terminal completion state. Participants join and abandon over time, each with its own `Contribute`, `Observe` and `Receive` info, and the quest completes once.
# * A mission system where every player in the game works toward one shared goal.
# * A tutorial quest line that guides a player through the mechanics of your game, one quest after another.
# * An achievement system where each player owns a quest and progresses toward it alone.
quest<native><public> := class<abstract>(objective):
    # Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` veto returns that guard's own errors.
    (/Verse.org/Progression/quest:)Join<native><final><public>(Participant:quest_participant, Info:quest_participant_info)<transacts>:result(quest_membership, []quest_error)

    # Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own errors.
    Abandon<native><final><public>(Participant:quest_participant)<transacts>:result(void, []quest_error)

    # Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires.
    SetCollection<native><final><public>(InCollection:quest_collection)<transacts>:void

    # Succeeds if `Participant` may join this quest under `Info`; the default succeeds.
    # Veto by returning errors.
    CanJoin<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)

    # Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the default succeeds.
    # Veto by returning errors.
    CanAbandon<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)

    # Called when a participant joins this quest.
    OnJoin<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void

    # Called when a participant abandons this quest.
    OnAbandon<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void

    # Called when this quest completes.
    OnComplete<override><native><native_callable>(Reason:complete_objective_reason)<transacts>:void

    # The collection this quest belongs to; an archetype must name one.
    # Write it with `SetCollection`.
    var<private> Collection<native><public>:quest_collection

    # Signaled when a participant joins this quest; sends the new `quest_membership`.
    JoinEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when a participant abandons this quest; sends the removed `quest_membership`.
    AbandonEvent<native><final><public>:listenable(quest_membership) = external {}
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

## Specification (declarations)
- Editor record: a quest is listed in `Quests` of the collection as soon as it is created, with 0 memberships (`coll.quests=1(this=0)`). `Join` is possible without `Activate`.
- Editor record: calling `Complete` a second time after the first `Complete` gives an error result. A plain `objective` gives `ok` the second time too and calls `OnComplete` again, so quest is stricter.

## Example
```verse
using { /Verse.org/Progression }

# 何もしない quest（Collection だけ渡して作る）
plain_quest := class(quest){}

Make(Co:quest_collection)<transacts>:quest =
    plain_quest{Collection := Co}
```
