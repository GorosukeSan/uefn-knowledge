# basic_quest.OnAbandon

> 要約: 参加者がこのクエストを放棄したときに呼ばれる。`OnJoin` の逆で、`agent_quest_participant` の所属が `Objective` へ行った貢献を取り下げる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Called when a participant abandons this quest; withdraws an `agent_quest_participant` membership's `Objective` contribution, mirroring `OnJoin`.
OnAbandon<override><native><native_callable>(Participant:(/Verse.org:)Progression.quest_participant, Info:(/Verse.org:)Progression.quest_participant_info)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate → Join → Abandon` → `log=[activate,join,abandon]`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onabandon_example := class<abstract>(basic_quest):
    OnAbandon<override>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void =
        (super:)OnAbandon(Participant, Info)
        Print("quest abandoned")
```
