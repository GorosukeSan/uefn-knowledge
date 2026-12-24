# quest

> 要約: 動的な参加と最終的な完了状態を持つ達成可能な目標（`objective` を継承する抽象クラス）。`Collection` と参加・離脱のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Collection` | `var<private> Collection<native><public>:quest_collection` | この quest が属する collection。archetype では必ず指定する。`SetCollection` で書き換える。 |
| `JoinEvent` | `JoinEvent<native><final><public>:listenable(quest_membership) = external {}` | participant がこの quest に参加したときに通知する。新しい `quest_membership` を送る。 |
| `AbandonEvent` | `AbandonEvent<native><final><public>:listenable(quest_membership) = external {}` | participant がこの quest を放棄したときに通知する。取り除かれた `quest_membership` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Join](Join.md) | `Participant` を `Info` つきでこのクエストに加え、新しい `quest_membership` を返す。拒否された場合はエラーを返し、`CanJoin` が拒否したときはその側のエラーを返す。 |
| [Abandon](Abandon.md) | `Participant` をこのクエストから外す。拒否された場合はエラーを返し、`CanAbandon` が拒否したときはその側のエラーを返す。 |
| [SetCollection](SetCollection.md) | このクエストとそのメンバーシップを `InCollection` へ移す。`JoinEvent` や `AbandonEvent` は発火しない。 |
| [CanJoin](CanJoin.md) | `Participant` が `Info` でこのクエストに参加してよいときに成功する。既定では成功し、エラーを返すと拒否になる。 |
| [CanAbandon](CanAbandon.md) | `Participant` がこのクエストを放棄してよいときに成功する。`Info` は外れるメンバーシップが持っていた参加情報。既定では成功し、エラーを返すと拒否になる。 |
| [OnJoin](OnJoin.md) | 参加者がこのクエストに参加したときに呼ばれる。 |
| [OnAbandon](OnAbandon.md) | 参加者がこのクエストを放棄したときに呼ばれる。 |
| [OnComplete](OnComplete.md) | このクエストが完了したときに呼ばれる。 |

## 仕様（宣言）
- 実機の記録: quest は作った時点で collection の `Quests` に載り、membership は 0 件（`coll.quests=1(this=0)`）。`Activate` しなくても `Join` はできる。
- 実機の記録: 1 回目の `Complete` の後に 2 回目の `Complete` を呼ぶとエラー結果。素の `objective` では 2 回目も `ok` で `OnComplete` がもう一度呼ばれるので、quest のほうが厳しい。

## 例
```verse
using { /Verse.org/Progression }

# 何もしない quest（Collection だけ渡して作る）
plain_quest := class(quest){}

Make(Co:quest_collection)<transacts>:quest =
    plain_quest{Collection := Co}
```
