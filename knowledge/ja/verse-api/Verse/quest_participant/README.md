# quest_participant
> 要約: クエストに参加する「参加者」です。プレイヤー1人のこともあれば、チームを1つの参加者として扱うこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
プレイヤーを参加させるなら、派生クラスを作る必要はありません。`agent_quest_participant{Agent := Player}`をそのまま使います。

チームで1つの参加枠にしたいときや、参加したときの処理をまとめたいときに、このクラスを継承します。

## 使い方
プレイヤーごとに参加者を1つ作り、使い回す入れ物です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

participant_book := class:
    var Participants:[agent]quest_participant = map{}

    GetParticipant(Player:agent)<transacts>:quest_participant =
        if (Existing := Participants[Player]):
            Existing
        else:
            NewParticipant := agent_quest_participant{Agent := Player}
            if (set Participants[Player] = NewParticipant) {}
            NewParticipant
```

`<unique>`なクラスなので、同じ人からでも作り直すと別の参加者になります。作り直した参加者では、クエストへの2つ目の参加は断られ、放棄にも元の参加者が要ります。1人に1つ作って、ずっと同じものを渡してください。

## 動きと注意点
参加したとき、`OnJoin`はクエスト側のあとに呼ばれます。`OnAbandon`は、参加の記録が消える前に呼ばれるので、中でまだ参加中の情報を見られます。

`CompleteEvent`は、参加しているクエストが終わるたびに1回届きます。中身は[quest_membership_complete_event_data](../quest_membership_complete_event_data/README.md)で、どのクエストかは`Membership.Quest`でわかります。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `JoinEvent` | `listenable(quest_membership)` | この参加者がクエストに参加したときに届く。 |
| `AbandonEvent` | `listenable(quest_membership)` | この参加者がクエストを抜けたときに届く。 |
| `CompleteEvent` | `listenable(quest_membership_complete_event_data)` | 参加しているクエストが終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnJoin`、`OnAbandon`、`OnComplete` | 参加、放棄、完了のときに呼ばれる。オーバーライドして使う。 |

## 関連
- [quest](../quest/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
- [quest_membership](../quest_membership/README.md)
