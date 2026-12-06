# basic_quest

> 要約: `Objective` が完了すると自動で完了し、報酬を付与する抽象クエスト。`quest`・`has_objective`・`has_quest_rewards` を継承・実装する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A quest that auto-completes when its `Objective` is or becomes `Complete`, and grants its `Rewards` once over the quest's live memberships on a succeeding completion.
# Represents the "Do X, Get Y" paradigm for goal setting: for example, pick up 5 apples, where each apple picked up adds progress, and on completion a reward is distributed to the participants set to receive.
basic_quest<native><public> := class<abstract>((/Verse.org:)Progression.quest, (/Verse.org:)Progression.has_objective, has_quest_rewards):
```

## 関数
| 関数 | digest の説明 |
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
