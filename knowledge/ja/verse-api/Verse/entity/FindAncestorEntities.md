# entity.FindAncestorEntities

> 要約: 祖先から、指定した entity の型を列挙する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
