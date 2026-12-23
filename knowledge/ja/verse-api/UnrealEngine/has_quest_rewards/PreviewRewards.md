# has_quest_rewards.PreviewRewards

> 要約: いま `GrantRewards` を呼んだ場合に付与される内容を返す。`CanGrant` が拒否する報酬は含まれず、空のリストは誰にも支払われない報酬を表す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Returns what `GrantRewards` would grant right now.
# A reward whose `CanGrant` refuses is omitted, and an empty list is a reward that pays nobody.
PreviewRewards<final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[quest_reward][](/Verse.org:)Progression.quest_membership = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Rewards = [Rw] で PreviewRewards` → `preview=1 granted=0`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

CountRewards(Q:has_quest_rewards, Members:[]quest_membership)<reads>:int =
    # 報酬ごとの受取人の対応表
    Preview := Q.PreviewRewards(Members)
    Preview.Length
```
