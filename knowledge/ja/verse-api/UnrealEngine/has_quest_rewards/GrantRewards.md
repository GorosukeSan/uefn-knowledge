# has_quest_rewards.GrantRewards

> 要約: `Rewards` のすべての報酬を配列の順に、`Info` が `Receive` を持ち `CanReceive` が受け入れる所属へ付与し、`Grant` が成功した報酬ごとの受取人を返す。エラーは一部が付与されなかったことを表す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Grants every reward in `Rewards`, in array order, to the memberships whose `Info` has `Receive` and that `CanReceive` accepts for it, and returns the recipients of each reward whose `Grant` succeeded.
# An error means not everything was granted: rewards whose `Grant` succeeded stay granted, and the errors are every failing `Grant`'s, concatenated.
GrantRewards<final><native_callable><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([quest_reward][](/Verse.org:)Progression.quest_membership, []quest_reward_error) = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Rewards = [Rw] の quest で GrantRewards（1 人）` → `result=ok(rewards=1 got=1) granted=1`

## 注意点
- `Grant` が成功した報酬は付与されたままで、エラーは失敗した `Grant` すべてを連結したものになる。

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Pay(Q:has_quest_rewards, Members:[]quest_membership)<transacts>:void =
    Result := Q.GrantRewards(Members)
    if (Granted := Result.GetSuccess[]):
        Print("rewards granted: {Granted.Length}")
    else:
        Print("some rewards failed")
```
