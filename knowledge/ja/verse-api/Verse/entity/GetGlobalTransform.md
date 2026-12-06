# entity.GetGlobalTransform

> 要約: ワールド空間の transform を返す。transform_component が無ければ単位 transform（または親のもの）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the global transform of this entity, in the case the entity does not have a transform_component it will return the transform of the first parent that has a transform. From <predicts> code on a client, a transform that follows an origin other than an entity, itself or through an ancestor, refuses the read: a resimulation never rewinds what such an origin follows.
(InEntity:entity).GetGlobalTransform<native><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetGlobalTransform(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entity{} の GetGlobalTransform().Translation` → `(L=0.000000,U=0.000000,F=0.000000)`
