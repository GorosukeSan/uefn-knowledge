# entity.FindAncestorEntitiesWithTag

> 要約: 祖先から、指定した tag の型を持つ entity を列挙する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
