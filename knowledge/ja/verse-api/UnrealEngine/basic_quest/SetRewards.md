# basic_quest.SetRewards

> 要約: `Rewards` を書き込み、クエスト UI に表示される内容を更新する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Writes `Rewards` and refreshes what this quest shows in the quest UI.
SetRewards<override><native><final>(InRewards:[]quest_reward)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Rewards を 2 つにする → fail で Complete（配られないはず）` → `rewards=2 completeFail=0`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Reward(Q:basic_quest, Rewards:[]quest_reward)<transacts>:void =
    Q.SetRewards(Rewards)
```
