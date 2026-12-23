# npc_actions_component.StopNavigation

> 要約: ナビゲーションを停止する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Stop navigation.
StopNavigation<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

stopnavigation_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Actions := Entity.GetComponent[npc_actions_component]):
            Actions.StopNavigation()
```
