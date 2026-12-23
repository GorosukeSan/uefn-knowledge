# health_component.RemoveHealthPool

> 要約: 体力プールを外す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# Removes the given pool instance (health_pool_entry is unique).
RemoveHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddHealthPool → RemoveHealthPool、もう一度、足していないプールの RemoveHealthPool` → `afterRemove=0 removeTwice/notAdded: pools=0`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

RemoveShield(Health:health_component, Pool:health_pool_entry)<transacts>:void =
    Health.RemoveHealthPool(Pool)
```
