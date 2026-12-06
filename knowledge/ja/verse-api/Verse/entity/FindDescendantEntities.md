# entity.FindDescendantEntities

> 要約: 子孫から、指定した entity の型（とその派生）を列挙する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
