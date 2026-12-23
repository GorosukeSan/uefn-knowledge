# quest_reward.Preview

> 要約: `Grant` がいま支払うはずの `quest_membership` の配列を返す。支払いやイベント発火は行わない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Returns the memberships `Grant` would pay right now; runs no payout and fires nothing.
Preview<native><final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[](/Verse.org:)Progression.quest_membership
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人の membership で Preview` → `preview=1 granted=0 calls=0`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Who(R:quest_reward, Members:[]quest_membership)<reads>:int =
    # 実際には付与せず、受け取る対象だけを調べる
    R.Preview(Members).Length
```
