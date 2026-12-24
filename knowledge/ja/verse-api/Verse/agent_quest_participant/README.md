# agent_quest_participant

> 要約: プレイヤーやNPCなど、`agent`1人をクエストの参加者として表すクラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
[quest](../quest/README.md)の`Join`は`agent`を直接受け取らず、参加者の[quest_participant](../quest_participant/README.md)を受け取ります。1人ずつ参加させるなら、`agent_quest_participant{Agent := Player}`と作って渡します。チームをまとめて1つの参加者にしたいときだけ、`quest_participant`を継承して自作します。

作るのは1人につき1回です。作り直すと別の参加者として扱われるので、放棄するときも参加したときと同じ物を渡します。1人に1つずつ取っておくコードは、[quest_participantのサンプル](../quest_participant/README.md)にあります。

## 使い方
クエストの側から人を調べるときは、参加者をこの型にキャストして`Agent`を読みます。次の例は、参加ボタンを出すかどうかの判定に使えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# この人がクエストに参加していれば成功する
HasJoined<public>(Quest:quest, Player:agent)<reads><decides>:void =
    Members := Quest.Collection.Quests[Quest]
    Matches := for:
        Member : Members
        Participant := agent_quest_participant[Member.Participant]
        Participant.Agent = Player
    do:
        Member
    Matches.Length > 0
```

チームなど、`agent_quest_participant`ではない参加者はキャストに失敗し、数に入りません。

## 宣言
```verse
# A quest participant backed by an agent.
agent_quest_participant<native><public> := class(quest_participant):
    # The agent this participant represents.
    Agent<native><public>:agent
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Agent` | `agent` | この参加者が表す人。作るときに渡す。 |

## 関連
- [quest_membership](../quest_membership/README.md)
