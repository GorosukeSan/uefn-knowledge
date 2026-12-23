# quest_reward.Grant

> 要約: この報酬を `Memberships` に付与し、`OnGrant` に渡した所属を返す。`CanGrant` を確認し、`CanReceive` が受け入れる所属を残し、重複を除いて `OnGrant` に渡す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Grants this reward over `Memberships` and returns the ones it handed to `OnGrant`: asks `CanGrant`, keeps the memberships `CanReceive` accepts, collapses duplicates and hands that set to `OnGrant`.
# A `CanGrant` refusal is the only error: nothing is delivered and the guard's own errors come back.
Grant<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([](/Verse.org:)Progression.quest_membership, []quest_reward_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空の配列で Grant → 同じ membership を 2 つ並べて Grant` → `grant=ok(0) granted=1 dup=ok(1)`

## 注意点
- エラーになるのは `CanGrant` が拒否した場合だけで、その場合は何も届けられない。

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Give(R:quest_reward, Members:[]quest_membership)<transacts>:void =
    Result := R.Grant(Members)
    if (Received := Result.GetSuccess[]):
        Print("granted to {Received.Length}")
```
