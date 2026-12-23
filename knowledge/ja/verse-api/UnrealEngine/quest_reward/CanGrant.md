# quest_reward.CanGrant

> 要約: この報酬を付与できるかどうかを返す。既定では成功し、拒否はエラーの戻り値で表す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return.
CanGrant<native><native_callable><public>()<reads>:result(void, []quest_reward_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Veto にして Grant` → `veto=error(1) calls=0`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Ready(R:quest_reward)<reads>:logic =
    if (R.CanGrant().GetSuccess[]):
        true
    else:
        false
```
