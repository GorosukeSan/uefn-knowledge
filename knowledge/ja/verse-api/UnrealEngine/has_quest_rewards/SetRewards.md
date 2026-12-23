# has_quest_rewards.SetRewards

> 要約: 報酬のリストを置き換える。何も付与されず、イベントも発火しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Replaces the reward list; nothing is granted and no event fires.
SetRewards<native_callable><public>(InRewards:[]quest_reward)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetRewards の前後の Rewards.Length` → `before=0 after=2 granted=0`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Reward(Q:has_quest_rewards, Rewards:[]quest_reward)<transacts>:void =
    Q.SetRewards(Rewards)
```
