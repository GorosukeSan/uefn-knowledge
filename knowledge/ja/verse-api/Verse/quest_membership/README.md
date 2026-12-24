# quest_membership
> 要約: 「だれが、どのクエストに、どんな立場で参加しているか」を表す1件の記録です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
[quest](../quest/README.md)の`Join`が成功したときの戻り値と、参加や放棄のイベントの中身がこれです。自分で作ることはできません。

`Info`は写しではなく、参加中の値そのものです。`Membership.Info.SetReceive(false)`のように呼ぶと、参加したあとでも立場を変えられます。

## 使い方
あるクエストの参加者のうち、報酬を受け取る人だけを集めます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

GetRewardedAgents(Quest:quest)<reads>:[]agent =
    if (Members := Quest.Collection.Quests[Quest]):
        for:
            Member : Members
            Member.Info.Receive?
            Participant := agent_quest_participant[Member.Participant]
        do:
            Participant.Agent
    else:
        array{}
```

## 宣言
```verse
# Record binding a quest to a participant with participation info.
quest_membership<native><public> := class<final><epic_internal>:
    # The quest this membership belongs to.
    Quest<native><public>:quest

    # The participant in this membership.
    Participant<native><public>:quest_participant

    # This membership's live participation info.
    Info<native><public>:quest_participant_info
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Quest` | `quest` | 参加しているクエスト。 |
| `Participant` | `quest_participant` | 参加者。 |
| `Info` | `quest_participant_info` | 参加のしかた。 |

## 関連
- [quest](../quest/README.md)
- [quest_collection](../quest_collection/README.md)
- [quest_participant_info](../quest_participant_info/README.md)
