# npc_actions_component.Idle

> 要約: 指定した時間（`?Duration`）だけ何もせず待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Stay idle for a specific duration.
Idle<native><public>(?Duration:float = external {})<suspends>:void
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

idle_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Actions := Entity.GetComponent[npc_actions_component]):
            Actions.Idle(?Duration := 3.0)
            Print("3 秒待った")
```
