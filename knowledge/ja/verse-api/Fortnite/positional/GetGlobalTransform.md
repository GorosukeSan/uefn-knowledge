# positional.GetGlobalTransform

> 要約: オブジェクトのグローバル座標系の`transform`を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the transform of the object.
GetGlobalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
