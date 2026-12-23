# agent.GetPossessedEntities

> 要約: その agent が possess している possessable_component の一覧。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# All entities possessed by this agent.
(InAgent:agent).GetPossessedEntities<public>()<reads>:[]possessable_component = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `agent` の値に対して `X.GetPossessedEntities(...)` と呼ぶ

## 実機での挙動
- v44.00: `プレイヤーの GetPossessedEntities().Length` → `1`

## 仕様
- プレイヤーの `GetPossessedEntities().Length` は 1。

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

CountPossessed(A:agent):int =
    A.GetPossessedEntities().Length
```
