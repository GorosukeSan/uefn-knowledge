# quest_reward.CanReceive

> 要約: `Membership` がこの報酬を受け取れるなら成功する。既定では成功し、拒否された所属は付与から外れるだけで、`Grant` のエラーにはならない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Succeeds if `Membership` may receive this reward; the default succeeds, and a refusal drops that membership from the grant and is not an error on `Grant`.
CanReceive<native><native_callable><public>(Membership:(/Verse.org:)Progression.quest_membership)<reads>:result(void, []quest_reward_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Refuse にして Grant` → `refuse=ok(0) granted=0 calls=1`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Eligible(R:quest_reward, M:quest_membership)<reads>:logic =
    if (R.CanReceive(M).GetSuccess[]):
        true
    else:
        false
```
