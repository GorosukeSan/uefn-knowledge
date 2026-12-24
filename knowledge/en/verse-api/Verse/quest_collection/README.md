# quest_collection
> Summary: A set that quests live in. It holds who has joined which quest.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Every quest belongs to exactly one collection. One per person gives a personal quest log, one per team gives team missions, and a single one shared by everybody gives an island-wide goal.

To show quests in the Fortnite quest screen, use the subclass `fort_quest_collection`.

## How to use it
A class that receives every completion in one place and counts them. You do not need to subscribe again for each new quest.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

quest_counter := class:
    Collection:quest_collection
    var SucceededCount:int = 0
    var Subscription:?cancelable = false

    Start():void =
        Stop()
        set Subscription = option{Collection.CompleteEvent.Subscribe(OnQuestCompleted)}

    Stop():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    OnQuestCompleted(Data:quest_complete_event_data):void =
        if (succeed_objective_reason[Data.Reason]):
            set SucceededCount += 1
```

## Behavior and notes
`Quests` is a `map` from quest to its memberships, and `Participants` from participant to theirs. A quest appears in `Quests` with an empty array as soon as it is created.

When everybody leaves, the `Quests` entry stays but the `Participants` entry disappears (v44.00). `Participants[someone]` fails for a participant who has joined nothing.

`OnComplete` and `CompleteEvent` happen once per quest, whether it has many participants or none. To receive one per person, use `CompleteEvent` on [quest_participant](../quest_participant/README.md).

## Declaration
```verse
# The source of truth for quest participation. Home quests in one collection per scope: per player, per team or shared by the whole session.
# * Per player: each player's own quest log and achievements.
# * Per team: a team's missions, joined by a team participant.
# * Shared: one collection every participant joins for a server-wide goal.
quest_collection<native><public> := class<unique>:
    # Called when a participant joins a quest in this collection.
    # Not called when `SetCollection` moves a quest in.
    OnJoin<native><native_callable><protected>(Membership:quest_membership)<transacts>:void

    # Called when a participant abandons a quest in this collection.
    # Not called when `SetCollection` moves a quest out.
    OnAbandon<native><native_callable><protected>(Membership:quest_membership)<transacts>:void

    # Called once when a quest in this collection completes.
    OnComplete<native><native_callable><protected>(Quest:quest, Reason:complete_objective_reason)<transacts>:void

    # Signaled when a participant joins any quest in this collection; sends the new `quest_membership`.
    JoinEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when a participant abandons any quest in this collection; sends the removed `quest_membership`.
    AbandonEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled once when a quest in this collection completes.
    CompleteEvent<native><final><public>:listenable(quest_complete_event_data) = external {}

    # All memberships indexed by quest.
    var<private> Quests<native><public>:[quest][]quest_membership = external {}

    # All memberships indexed by participant.
    var<private> Participants<native><public>:[quest_participant][]quest_membership = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Quests` | `[quest][]quest_membership` | Memberships by quest. |
| `Participants` | `[quest_participant][]quest_membership` | Memberships by participant. |
| `JoinEvent` | `listenable(quest_membership)` | Sent when someone joins any quest here. |
| `AbandonEvent` | `listenable(quest_membership)` | Sent when someone leaves any quest here. |
| `CompleteEvent` | `listenable(quest_complete_event_data)` | Sends the quest and reason when any quest here completes. |

## Functions
| Function | Description |
| --- | --- |
| `OnJoin`, `OnAbandon` | Called when someone joins or leaves a quest here. Not called for `SetCollection`. |
| `OnComplete` | Called once when a quest here completes. |

## Related
- [quest](../quest/README.md)
- [quest_complete_event_data](../quest_complete_event_data/README.md)
- [quest_membership](../quest_membership/README.md)
