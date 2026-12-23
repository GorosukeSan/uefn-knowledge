# npc_behavior.OnEnd

> 要約: NPCがシミュレーションから取り除かれたときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# This function is called when the NPC is removed from the simulation.
OnEnd<native_callable><public>():void = external {}
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 仕様（宣言）
- NPC がシミュレーションから取り除かれるときに呼ばれる、というのが digest の説明。`OnBegin` で始めた仕事との対応は digest の説明からの推測で、実機では未確認。<!-- extra -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

onend_behavior := class(npc_behavior):
    OnEnd<override>():void =
        Print("NPC がシミュレーションから外れた")
```
