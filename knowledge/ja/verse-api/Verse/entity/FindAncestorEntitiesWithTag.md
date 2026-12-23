# entity.FindAncestorEntitiesWithTag

> 要約: 祖先から、指定した tag の型を持つ entity を列挙する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all ancestor entities to `InEntity` that has any tags of type `tag_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindAncestorEntitiesWithTag(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `孫 G から FindAncestorEntitiesWithTag（G・K・P に tag a）→ 件数（自分を含むか）` → `2`
- 確認済み（v44.00 実機、作った木から決まる件数と、祖先・子孫の別の検索の件数）: `祖先の検索 4 種と子孫の検索 2 種を、GetParent / GetEntities を自分でたどった数と比べる` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## 仕様
- 自分は含まない（UEFN 実機の記録: G・K・P にタグを付け、G から探して 2 件）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

zone_tag := class(tag){}

# 祖先のうち zone_tag を付けた entity（自分は含まない）
ZoneAncestors(E:entity):[]entity =
    for (A : E.FindAncestorEntitiesWithTag(zone_tag)):
        A
```
