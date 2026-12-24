# quest_collection
> 要約: クエストを入れておく集まりです。だれがどのクエストに参加しているかは、ここにまとまっています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
すべてのクエストは、必ずどれか1つのコレクションに属します。1人に1つ作れば個人のクエスト一覧に、チームに1つ作ればチームの任務になります。全員で1つを使えば、島全体の目標です。

Fortniteのクエスト画面に出したいときは、派生クラスの`fort_quest_collection`を使います。

## 使い方
どのクエストが終わっても1か所で受け取り、終えた数を数えるクラスです。クエストを足すたびにサブスクライブし直す必要がありません。

（型チェック済み・v44.10）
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

## 動きと注意点
`Quests`はクエストから、`Participants`は参加者から、参加の記録を引く`map`です。クエストを作った時点で、`Quests`には空の配列で入ります。

全員が抜けても`Quests`の項目は残りますが、`Participants`の項目は消えます（v44.00）。`Participants[だれか]`は、1つも参加していない人では失敗します。

`OnComplete`と`CompleteEvent`は、クエスト1つにつき1回です。参加者が何人いても、1人もいなくても変わりません。人ごとに受け取りたいときは、[quest_participant](../quest_participant/README.md)の`CompleteEvent`を使います。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Quests` | `[quest][]quest_membership` | クエストごとの参加の記録。 |
| `Participants` | `[quest_participant][]quest_membership` | 参加者ごとの参加の記録。 |
| `JoinEvent` | `listenable(quest_membership)` | どれかのクエストに参加があったときに届く。 |
| `AbandonEvent` | `listenable(quest_membership)` | どれかのクエストから抜けたときに届く。 |
| `CompleteEvent` | `listenable(quest_complete_event_data)` | どれかのクエストが終わったときに、クエストと理由を届ける。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnJoin`、`OnAbandon` | 中のクエストで参加や放棄があったときに呼ばれる。`SetCollection`で移したときは呼ばれない。 |
| `OnComplete` | 中のクエストが終わったときに1回呼ばれる。 |

## 関連
- [quest](../quest/README.md)
- [quest_complete_event_data](../quest_complete_event_data/README.md)
- [quest_membership](../quest_membership/README.md)
