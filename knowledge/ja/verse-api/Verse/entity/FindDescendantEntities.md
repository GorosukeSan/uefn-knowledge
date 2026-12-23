# entity.FindDescendantEntities

> 要約: 子孫から、指定した entity の型（とその派生）を列挙する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all descendant entities including `InEntity` of type `entity_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntities<native><public>(entity_type:castable_subtype(entity))<transacts>:generator(entity_type)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindDescendantEntities(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `子・孫が probe_entity、もう 1 つの子が entity → probe_entity / entity で検索` → `probe=2 entity=4`
- 片側だけ確認（v44.00 実機）: `子・孫・別の枝の孫が probe_entity の木で、FindDescendantEntities の件数を GetEntities の再帰で数えた件数と比べる` → `find probe=3 entity=5 / manual probe=3 entity=5` — 2方向目: probe=2 entity=4
- 確認済み（v44.00 実機、2 方向: 予想した件数と、GetEntities の再帰で数えた件数）

## 仕様
- 走査の最初に `InEntity` 自身を判定する。自分が型に合えば結果に入る（UEFN 実機の記録: 自分・子・孫の木で `entity` を探して自分を含む数になる）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

my_entity := class<concrete>(entity){}

# 自分を含む子孫から my_entity を数える
CountMine(E:entity):int =
    var N:int = 0
    for (X : E.FindDescendantEntities(my_entity)):
        set N += 1
    N
```
