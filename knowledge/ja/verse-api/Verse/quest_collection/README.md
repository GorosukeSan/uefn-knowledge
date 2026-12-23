# quest_collection

> 要約: クエスト参加の唯一の情報源。スコープごとに1つのコレクションにクエストを置く。参加・離脱・完了のイベントと、クエスト・参加者の一覧を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant joins any quest in this collection; sends the new `quest_membership`. |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | Signaled when a participant abandons any quest in this collection; sends the removed `quest_membership`. |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(quest_complete_event_data) = external {}` | Signaled once when a quest in this collection completes. |
| `Quests` | `var<private> Quests<native><public>:[quest][]quest_membership = external {}` | All memberships indexed by quest. |
| `Participants` | `var<private> Participants<native><public>:[quest_participant][]quest_membership = external {}` | All memberships indexed by participant. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnJoin](OnJoin.md) | Called when a participant joins a quest in this collection. Not called when `SetCollection` moves a quest in. |
| [OnAbandon](OnAbandon.md) | Called when a participant abandons a quest in this collection. Not called when `SetCollection` moves a quest out. |
| [OnComplete](OnComplete.md) | Called once when a quest in this collection completes. |

## 仕様（宣言）
- 実機の記録: quest を作ると `Quests` に空の配列で載る（`coll.quests=1(this=0)`）。Abandon すると `Participants` のキーは消えるが `Quests` のキーは残る。
- 実機の記録: `SetCollection` で移した quest は旧 collection の `Quests` から消え、新しい collection の `Quests` に載る。`OnJoin`・`OnAbandon` は呼ばれない。
