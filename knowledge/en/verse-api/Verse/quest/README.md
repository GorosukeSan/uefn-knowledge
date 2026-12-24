# quest
> Summary: A goal that people can join and leave. It inherits from [objective](../objective/README.md) and adds who takes part and which collection it belongs to.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
For an ordinary "reach the goal, get a reward" quest, use `basic_quest` instead of this class. When its inner objective completes, the quest completes and the rewards are granted.

Inherit from `quest` directly when you need no rewards or want full control of how it ends. Joining and leaving work the same for both, as described here.

## How to use it
A quest with a member limit. The current number of members comes from its [quest_collection](../quest_collection/README.md).

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

quest_full_error := class(quest_error){}

party_quest := class(quest):
    MaxMembers:int = 4
    FullError:quest_full_error = quest_full_error{}

    CanJoin<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if:
            Members := Collection.Quests[Self]
            Members.Length >= MaxMembers
        then:
            MakeError(array{FullError})
        else:
            MakeSuccess()

# Returns true if the player could join
JoinParty(Quest:party_quest, Participant:quest_participant)<transacts>:logic =
    Joined := Quest.Join(Participant, quest_participant_info{})
    if (Joined.GetSuccess[]):
        true
    else:
        # Not only a full party: also someone already in, or a completed quest
        Print("Could not join")
        false
```

`Collection` has no default, so you must pass it when creating the quest. Leaving it out is error 3600. What joins is not the `agent` itself but a [quest_participant](../quest_participant/README.md). Create one `agent_quest_participant{Agent := Player}` per person and pass that same one for joining and leaving.

## Joining and abandoning
`Join` and `Abandon` return a `result`. In v44.00 the results were:

| Call | Result |
| --- | --- |
| `Join` before `Activate` | Succeeds |
| `Join` again while a member | Error |
| `Join` a completed quest | Error |
| `Abandon` when not a member | Error |

On joining, `OnJoin` is called on the quest, then the participant, then the collection. On abandoning, `OnAbandon` is called in the reverse order. When someone leaves, the quest goes on for the others.

## Behavior and notes
A quest completes only once. Unlike a plain `objective`, a second `Complete` is an error. To let people play it again, create a new quest.

A quest has no "failed" state. Winning and losing are told by [complete_objective_reason](../complete_objective_reason/README.md), and every participant gets the same reason. If the result should differ per person, create one quest per person.

`OnComplete` is called on the quest, then on each participant, then on the collection (v44.00). When you override it on the quest, call `(super:)OnComplete(Reason)` inside it. Otherwise the quest does not complete.

Moving a quest with `SetCollection` takes its participants along. No join or abandon event fires.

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
| Field | Type | Description |
| --- | --- | --- |
| `Collection` | `quest_collection` | The collection it belongs to. Required at creation; change it later with `SetCollection`. |
| `JoinEvent` | `listenable(quest_membership)` | Sends the new [quest_membership](../quest_membership/README.md) when someone joins. |
| `AbandonEvent` | `listenable(quest_membership)` | Sends the removed `quest_membership` when someone leaves. |

## Functions
| Function | Description |
| --- | --- |
| `Join` | Adds a participant and returns the `quest_membership`. |
| `Abandon` | Removes a participant. |
| `SetCollection` | Moves the quest and its members to another collection. |
| `CanJoin`, `CanAbandon` | Answer whether it is allowed. Return a [quest_error](../quest_error/README.md) to refuse. |
| `OnJoin`, `OnAbandon`, `OnComplete` | Called when it happens. Meant to be overridden. |

## Related
- [quest_collection](../quest_collection/README.md)
- [quest_participant](../quest_participant/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
- [basic_quest](../../UnrealEngine/basic_quest/README.md)
- [Paid items and quests](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
