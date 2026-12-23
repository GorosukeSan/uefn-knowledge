# entity.FindAncestorComponents

> 要約: 祖先の entity が持つ、指定した型の component を列挙する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all components attached to ancestor entities to `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindAncestorComponents<native><public>(component_type:castable_subtype(component))<transacts><predicts>:generator(component_type)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindAncestorComponents(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `親と自分に probe_component、自分から検索 → 件数` → `1`
- 確認済み（v44.00 実機、作った木から決まる件数と、祖先・子孫の別の検索の件数）: `祖先の検索 4 種と子孫の検索 2 種を、GetParent / GetEntities を自分でたどった数と比べる` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

score_component := class<final_super>(component):
    var Score:int = 0

# 祖先の score_component の合計
AncestorScore(E:entity):int =
    var Total:int = 0
    for (C : E.FindAncestorComponents(score_component)):
        set Total += C.Score
    Total
```
