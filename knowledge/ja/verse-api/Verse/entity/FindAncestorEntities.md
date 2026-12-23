# entity.FindAncestorEntities

> 要約: 祖先から、指定した entity の型を列挙する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all ancestor entities to `InEntity` of type `entity_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntities<native><public>(entity_type:castable_subtype(entity))<transacts>:generator(entity_type)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindAncestorEntities(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `P(probe_entity) > K(entity) > G(probe_entity) で G から検索` → `probe=1 entity=3`
- 確認済み（v44.00 実機、作った木から決まる件数と、GetParent をたどって数えた件数）: `祖先の検索 4 種と子孫の検索 2 種を、GetParent / GetEntities を自分でたどった数と比べる` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## 仕様
- 自分は含まない。親から根へ向かって辿る（`FForEachEntityHelper::ForEachAncestorEntity`、親が無くなるまで）。UEFN 実機の記録は、根のシミュレーション entity まで入った結果（P > K > G の G から `entity` で 3 件）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

my_entity := class<concrete>(entity){}

# 自分より上にある my_entity
Owners(E:entity):[]my_entity =
    for (A : E.FindAncestorEntities(my_entity)):
        A
```
