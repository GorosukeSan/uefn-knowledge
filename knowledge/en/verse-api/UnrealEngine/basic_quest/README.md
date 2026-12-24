# basic_quest

> Summary: The usual kind of quest: reach a goal, get a reward. When the goal completes, the quest completes and hands out its rewards.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
Make one derived class and give it a goal, the rewards and the [quest_collection](../../Verse/quest_collection/README.md) it belongs to. This joins a player, starts the quest and returns the goal to advance.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

collect_quest := class(basic_quest){}

StartQuest(Participant:quest_participant, Home:quest_collection, Rewards:[]quest_reward):progress_objective =
    Goal := progress_objective{RequiredProgress := 5.0}
    Quest := collect_quest:
        Objective := Goal
        Collection := Home
    Quest.SetRewards(Rewards)
    Joined := Quest.Join(Participant, quest_participant_info{})
    if (Joined.GetSuccess[]):
        Quest.Activate()
    Goal
```

From there you only call `SetProgress` on the goal. At 5 the quest completes and the rewards in `Rewards` are given. For `Participant`, pass the one `agent_quest_participant{Agent := Player}` you created for that person ([quest_participant](../../Verse/quest_participant/README.md)).

## Behavior and notes
### Rewards come only with success
When the goal completes and the quest succeeds, the rewards are given once. A quest ended with `fail_objective_reason`, for example when time runs out, gives nothing. Only participants whose `Receive` is `true` are paid.

### When you override
If you override `OnActivate`, `OnComplete` and so on, always call the original, such as `(super:)OnComplete(Reason)`. Starting the goal and handing out rewards happen there, so the quest gets stuck without it.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

announced_quest := class(basic_quest):
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        (super:)OnComplete(Reason)
        if (succeed_objective_reason[Reason]):
            Print("Quest complete")
```

### Switching goals midway
`SetObjective` moves on to another goal. If the quest is running, the new goal starts right away and the contributing players carry over. Pass a goal that is already complete and the quest completes too.

### Asking whether it may start
`CanActivate`, `CanDeactivate` and `CanComplete` check the conditions you added, not the current state. `CanDeactivate` succeeds even before the quest starts (v44.00). Read `State` to see whether it is running.

### Showing it in the quest UI
To show it in Fortnite's quest UI, also implement [has_quest_presentation](../has_quest_presentation/README.md) and put the quest in a `fort_quest_collection`.

## Declaration
```verse
# A quest that auto-completes when its `Objective` is or becomes `Complete`, and grants its `Rewards` once over the quest's live memberships on a succeeding completion.
# Represents the "Do X, Get Y" paradigm for goal setting: for example, pick up 5 apples, where each apple picked up adds progress, and on completion a reward is distributed to the participants set to receive.
basic_quest<native><public> := class<abstract>((/Verse.org:)Progression.quest, (/Verse.org:)Progression.has_objective, has_quest_rewards):
    # Succeeds if this quest may be activated: this quest's own errors concatenated with the inner `Objective`'s `CanActivate` errors.
    CanActivate<override><native><native_callable>()<reads>:result(void, [](/Verse.org:)Progression.objective_error)

    # Succeeds if this quest may be deactivated: this quest's own errors concatenated with the inner `Objective`'s `CanDeactivate` errors.
    CanDeactivate<override><native><native_callable>()<reads>:result(void, [](/Verse.org:)Progression.objective_error)

    # Succeeds if this quest may be completed: this quest's own errors concatenated with the inner `Objective`'s `CanComplete` errors.
    CanComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<reads>:result(void, [](/Verse.org:)Progression.objective_error)

    # Called when this quest activates; propagates the activation to the `Objective`.
    OnActivate<override><native><native_callable>()<transacts>:void

    # Called when this quest deactivates; propagates to the `Objective`.
    OnDeactivate<override><native><native_callable>()<transacts>:void

    # Called when this quest completes; grants `Rewards` only for a `succeed_objective_reason`.
    OnComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<transacts>:void

    # Called when a participant joins this quest; enrolls `agent_quest_participant` memberships as `Objective` contributors when `Info` has `Contribute` and that `Objective` tracks them.
    OnJoin<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void

    # Called when a participant abandons this quest; withdraws an `agent_quest_participant` membership's `Objective` contribution, mirroring `OnJoin`.
    OnAbandon<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void

    # Writes `Objective`, moves the contributing agents across and activates it if this quest is still running; completes this quest if the new objective is already complete.
    SetObjective<override><native><final>(InObjective:(/Verse.org:)Progression.objective)<transacts>:void

    # Writes `Rewards` and refreshes what this quest shows in the quest UI.
    SetRewards<override><native><final>(InRewards:[]quest_reward)<transacts>:void
```

## Functions
| Function | Description |
| --- | --- |
| `SetObjective` | Switches the goal |
| `SetRewards` | Replaces the rewards |
| `CanActivate` | Whether it may start. Includes the goal's own reasons |
| `CanDeactivate` | Whether it may stop. Includes the goal's own reasons |
| `CanComplete` | Whether it may complete. Includes the goal's own reasons |
| `OnActivate` | Called on start; also starts the goal |
| `OnDeactivate` | Called on stop; also stops the goal |
| `OnComplete` | Called on completion; gives the rewards on success |
| `OnJoin` | Called when someone joins. Registers people whose `Contribute` is `true` with a goal that tracks contributors |
| `OnAbandon` | Called when someone leaves; removes them as a contributor. If your goal keeps its own records, [remove them yourself too](../../Verse/has_objective_contributors/README.md) |

## Related
- [progress_objective](../progress_objective/README.md)
- [quest_reward](../quest_reward/README.md)
- [quest](../../Verse/quest/README.md)
- [In-island transactions](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
