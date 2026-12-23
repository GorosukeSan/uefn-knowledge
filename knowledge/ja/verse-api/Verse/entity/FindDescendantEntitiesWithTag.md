# entity.FindDescendantEntitiesWithTag

> 要約: 自分を含む子孫から、指定した tag の型を持つ entity を列挙する（順序は不定）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all descendant entities including `InEntity` that has any tags of type `tag_type`.
# When querying from the simulation entity, the simulation entity itself is not included in the results.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindDescendantEntitiesWithTag(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分・子・孫に tag a、もう 1 つの子には無し → 件数` → `3`
- 片側だけ確認（v44.00 実機）: `tag を付けたのが孫と別の枝の子だけ（間の子は無し）の木で、件数を ContainsTag の再帰で数えた件数と比べる` → `find=2 manual=2` — 2方向目: 自分・子・孫に tag a → 3
- 確認済み（v44.00 実機、2 方向: 予想した件数と、ContainsTag の再帰で数えた件数）

## 仕様
- 総当たりの経路では、最初に `InEntity` 自身を判定する。自分が型に合えば結果に入る（UEFN 実機の記録: 自分・子・孫に付けて 3 件）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

zone_tag := class(tag){}

# 子孫のうち zone_tag を付けた entity
Zones(E:entity):[]entity =
    for (X : E.FindDescendantEntitiesWithTag(zone_tag)):
        X
```
