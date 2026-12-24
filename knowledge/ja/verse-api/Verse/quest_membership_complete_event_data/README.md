# quest_membership_complete_event_data
> 要約: [quest_participant](../quest_participant/README.md)の`CompleteEvent`で届く、終わったクエストへの参加の記録と理由の組です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
参加者1人につき1回届くので、その人の画面に結果を出す、その人の成績に数える、といった処理に向いています。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# 参加者のクエストが 1 つ終わるまで待ち、報酬の対象かを知らせる
WatchReward(Participant:quest_participant)<suspends>:void =
    Data := Participant.CompleteEvent.Await()
    if:
        succeed_objective_reason[Data.Reason]
        Data.Membership.Info.Receive?
    then:
        Print("Reward granted")
```

クエストは`Membership.Quest`、立場は`Membership.Info`で読めます。

## 宣言
```verse
# Delivered by `quest_participant.CompleteEvent`.
quest_membership_complete_event_data<native><public> := struct<epic_internal>:
    # This participant's membership in the quest that completed.
    Membership<native><public>:quest_membership

    # Why the quest completed.
    Reason<native><public>:complete_objective_reason
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Membership` | `quest_membership` | 終わったクエストへの、この参加者の記録。 |
| `Reason` | `complete_objective_reason` | 終わった理由。 |

## 関連
- [quest_participant](../quest_participant/README.md)
- [quest_membership](../quest_membership/README.md)
- [quest_complete_event_data](../quest_complete_event_data/README.md)
