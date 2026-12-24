# quest_participant

> 要約: クエストに参加してメンバーシップを保持する主体の抽象クラス。`agent_quest_participant` が1人のエージェント用。参加・離脱・完了のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# An identity that joins quests and holds memberships. `agent_quest_participant` is a single agent; subclass `quest_participant` for any other identity, such as a team, and enroll its agents from `OnJoin` and `OnAbandon`.
# * A player: one participant per player, each owning its own quests.
# * A team: one participant for the team, so its members share a single membership.
# * The match: one participant every player in the game contributes to.
quest_participant<native><public> := class<abstract><unique><castable>:
    # Called after this participant has joined `Quest`.
    OnJoin<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void

    # Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped membership held.
    OnAbandon<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void

    # Called after a quest this participant is in has completed.
    OnComplete<native><native_callable><protected>(Quest:quest, Info:quest_participant_info, Reason:complete_objective_reason)<transacts>:void

    # Signaled when this participant joins a quest; sends the new `quest_membership`.
    JoinEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when this participant abandons a quest; sends the removed `quest_membership`.
    AbandonEvent<native><final><public>:listenable(quest_membership) = external {}

    # Signaled when a quest this participant is in completes.
    CompleteEvent<native><final><public>:listenable(quest_membership_complete_event_data) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | この participant が quest に参加したときに通知する。新しい `quest_membership` を送る。 |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | この participant が quest を放棄したときに通知する。取り除かれた `quest_membership` を送る。 |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(quest_membership_complete_event_data) = external {}` | この participant が参加している quest が達成されたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnJoin](OnJoin.md) | この参加者が `Quest` に参加した後に呼ばれる。 |
| [OnAbandon](OnAbandon.md) | この参加者が `Quest` を放棄するときに、メンバーシップが外れる前に呼ばれる。`Info` は外れるメンバーシップが持っていた参加情報。 |
| [OnComplete](OnComplete.md) | この参加者のいるクエストが完了した後に呼ばれる。 |

## 仕様（宣言）
- 実機の記録: 参加者の `OnJoin` は quest の `OnJoin` の後・collection の `OnJoin` の前に呼ばれる。完了時は quest → 参加者 → collection の順。
- 実機の記録: 同じ参加者が 2 つの quest に参加すると、`Participants` の自分の配列に 2 件並ぶ（`coll.participants=1(this=2)`）。
- 実機の記録: Abandon すると `Participants` からその参加者のキーごと消える（`coll.participants=0(this=-1)`）。
