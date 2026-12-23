# health_component.GetHealthPools

> 要約: 持っている体力プール（health_pool_entry）の配列を返す。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
# The health pools, in adjustment-application order.
GetHealthPools<public>()<reads>:[]health_pool_entry = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- v44.00: `付けたばかりの health_component と AddHealthPool 後の GetHealthPools の数` → `fresh=0 afterAdd=1`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Total(Health:health_component)<transacts>:float =
    var Sum:float = 0.0
    for (Pool : Health.GetHealthPools()):
        set Sum += Pool.CurrentValue
    Sum
```
