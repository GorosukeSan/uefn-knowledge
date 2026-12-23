# health_component.AddHealthPool

> 要約: 体力プールを足す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Appends a pool (applied after the existing pools).
AddHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じプールを 2 回、Current 300 / Max 100 のプールを 1 回 AddHealthPool` → `pools=3 values=50.000000/100.000000;50.000000/100.000000;300.000000/100.000000;`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AddShield(Health:health_component, Pool:health_pool_entry)<transacts>:void =
    Health.AddHealthPool(Pool)
```
