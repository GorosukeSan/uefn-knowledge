# quest_participant

> 要約: クエストに参加してメンバーシップを保持する主体の抽象クラス。`agent_quest_participant` が1人のエージェント用。参加・離脱・完了のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# An identity that joins quests and holds memberships. `agent_quest_participant` is a single agent; subclass `quest_participant` for any other identity, such as a team, and enroll its agents from `OnJoin` and `OnAbandon`.
# * A player: one participant per player, each owning its own quests.
# * A team: one participant for the team, so its members share a single membership.
# * The match: one participant every player in the game contributes to.
quest_participant<native><public> := class<abstract><unique><castable>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when this participant joins a quest; sends the new `quest_membership`. |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when this participant abandons a quest; sends the removed `quest_membership`. |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(quest_membership_complete_event_data) = external {}` | Signaled when a quest this participant is in completes. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnJoin](OnJoin.md) | Called after this participant has joined `Quest`. |
| [OnAbandon](OnAbandon.md) | Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped m |
| [OnComplete](OnComplete.md) | Called after a quest this participant is in has completed. |
