# entity.SetGlobalTransform

> 要約: ワールド空間の transform を設定する。transform_component が無ければ自動で付ける。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
(InEntity:entity).SetGlobalTransform<native><public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.SetGlobalTransform(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `親 (100,2000,0) の子を Global (150,2000,30) に置く` → `global=(L=150.000000,U=2000.000000,F=30.000000) local=(L=50.000000,U=0.000000,F=30.000000)`
- 片側だけ確認（v44.00 実機）: `逆向き: 親 (100,2000,0) の子に SetLocalTransform (50,0,30) をして GetGlobalTransform を読む` → `global=(L=150.000000,U=2000.000000,F=30.000000) local=(L=50.000000,U=0.000000,F=30.000000)` — 2方向目: 子を Global (150,2000,30) に置くと Local (50,0,30)
