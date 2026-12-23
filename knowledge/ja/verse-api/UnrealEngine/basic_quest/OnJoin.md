# basic_quest.OnJoin

> 要約: 参加者がこのクエストに参加したときに呼ばれる。`Info` が `Contribute` を持ち、`Objective` がそれを追跡する場合、`agent_quest_participant` の所属を `Objective` の貢献者として登録する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Called when a participant joins this quest; enrolls `agent_quest_participant` memberships as `Objective` contributors when `Info` has `Contribute` and that `Objective` tracks them.
OnJoin<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join → Abandon` → `log=[join,abandon]`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onjoin_example := class<abstract>(basic_quest):
    OnJoin<override>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void =
        (super:)OnJoin(Participant, Info)
        Print("quest joined")
```
