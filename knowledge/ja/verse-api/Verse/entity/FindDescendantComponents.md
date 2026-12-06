# entity.FindDescendantComponents

> 要約: 子孫の entity が持つ、指定した型の component を列挙する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Finds all components attached to descendant entities to and including `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindDescendantComponents<native><public>(component_type:castable_subtype(component))<transacts>:generator(component_type)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.FindDescendantComponents(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分と子に probe_component → 件数` → `2`
