# health_pool_entry.CanProcessAdjustment

> 要約: このプールがその増減を処理できるなら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Gates whether this pool processes an adjustment entry; the default
# processes everything - override for pool-specific rules (e.g. shields
# refuse Penetrating entries).
CanProcessAdjustment<public>(Adjustment:health_adjustment_entry)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `50/100 と 0/100 のプールで CanProcessAdjustment（+10 / -10 / カテゴリ付き）` → `delta10=ok delta-10=ok emptyPool=ok withCategory=ok`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Accepts(Pool:health_pool_entry, Adjustment:health_adjustment_entry)<reads>:logic =
    if (Pool.CanProcessAdjustment[Adjustment]):
        true
    else:
        false
```
