# entity.FindDescendantEntitiesWithComponent

> 要約: 子孫から、指定した型の component を持つ entity を列挙する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all descendant entities including `InEntity` containing a component of type `component_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithComponent<native><public>(component_type:castable_subtype(component))<transacts>:generator(entity)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindDescendantEntitiesWithComponent(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分と子 1 つに probe_component → 件数（自分を含むか）` → `2`
- 確認済み（v44.00 実機、作った木から決まる件数と、祖先・子孫の別の検索の件数）: `祖先の検索 4 種と子孫の検索 2 種を、GetParent / GetEntities を自分でたどった数と比べる` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## 仕様
- 走査の最初に `InEntity` 自身を判定する。自分も対象（UEFN 実機の記録: 自分と子 1 つに付けて 2 件）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

score_component := class<final_super>(component):
    var Score:int = 0

# score_component を持つ子孫の entity
Scorers(E:entity):[]entity =
    for (X : E.FindDescendantEntitiesWithComponent(score_component)):
        X
```
