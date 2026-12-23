# npc_behavior.GetEntity

> 要約: この振る舞いに関連づいた`entity`を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Returns the entity associated with this behavior.
GetEntity<native><public>()<transacts><decides>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

getentity_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (Npc := GetEntity[]):
            Print("NPC の entity を取得")
```
