# entity.FindAncestorEntitiesWithComponent

> 要約: 祖先から、指定した型の component を持つ entity を列挙する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all ancestor entities to `InEntity` containing a component of type `component_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntitiesWithComponent<native><public>(component_type:castable_subtype(component))<transacts>:generator(entity)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindAncestorEntitiesWithComponent(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `親と自分に probe_component、自分から検索 → 件数` → `1`
