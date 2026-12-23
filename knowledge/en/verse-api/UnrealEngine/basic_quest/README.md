# basic_quest

> Summary: A quest that auto-completes when its `Objective` is or becomes `Complete`, and grants its `Rewards` once over the quest's live memberships on a succeeding completion. Represents the "Do X, Get Y" paradigm for goal setting: for example, pick up 5 apples, where each apple picked up adds progress, and on completion a reward is distributed to the participants set to receive.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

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
| Function | Description (digest) |
| --- | --- |
| [CanActivate](CanActivate.md) | Succeeds if this quest may be activated: this quest's own errors concatenated with the inner `Objective`'s `CanActivate` |
| [CanDeactivate](CanDeactivate.md) | Succeeds if this quest may be deactivated: this quest's own errors concatenated with the inner `Objective`'s `CanDeactiv |
| [CanComplete](CanComplete.md) | Succeeds if this quest may be completed: this quest's own errors concatenated with the inner `Objective`'s `CanComplete` |
| [OnActivate](OnActivate.md) | Called when this quest activates; propagates the activation to the `Objective`. |
| [OnDeactivate](OnDeactivate.md) | Called when this quest deactivates; propagates to the `Objective`. |
| [OnComplete](OnComplete.md) | Called when this quest completes; grants `Rewards` only for a `succeed_objective_reason`. |
| [OnJoin](OnJoin.md) | Called when a participant joins this quest; enrolls `agent_quest_participant` memberships as `Objective` contributors wh |
| [OnAbandon](OnAbandon.md) | Called when a participant abandons this quest; withdraws an `agent_quest_participant` membership's `Objective` contribut |
| [SetObjective](SetObjective.md) | Writes `Objective`, moves the contributing agents across and activates it if this quest is still running; completes this |
| [SetRewards](SetRewards.md) | Writes `Rewards` and refreshes what this quest shows in the quest UI. |
