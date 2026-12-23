# health_component.GetHealthPool

> 要約: タグの型でプールを 1 つ取り出す。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# The first pool whose identity Tag is an instance of PoolTag; fails
# when none match.
GetHealthPool<public>(PoolTag:castable_subtype(health_pool_tag))<decides><reads>:health_pool_entry = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `p35_pool_tag のプールを足して GetHealthPool[p35_pool_tag] / [別のタグ] / [health_pool_tag]` → `byTag=40.000000/80.000000 otherTag=fail baseTag=found`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Current(Health:health_component)<reads>:float =
    # 型（または子クラス）が一致するプールを探す
    if (Pool := Health.GetHealthPool[health_pool_tag]):
        Pool.CurrentValue
    else:
        0.0
```
