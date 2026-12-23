# agent.IsEntityPossessed

> 要約: その agent がその possessable_component を possess していれば成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Checks if an entity is possessed.
(InAgent:agent).IsEntityPossessed<public>(PossessableComponent:possessable_component)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `agent` の値に対して `X.IsEntityPossessed(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの GetPossessedEntities()[0] で IsEntityPossessed` → `ownFirst=ok count=1`

## 仕様
- 片側だけ確認: プレイヤーの `GetPossessedEntities()[0]` で `IsEntityPossessed` を呼ぶと成功（`ownFirst=ok count=1`）。

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

OwnsAny(A:agent):logic =
    for (E : A.GetPossessedEntities()):
        if (A.IsEntityPossessed[E]):
            return true
    false
```
