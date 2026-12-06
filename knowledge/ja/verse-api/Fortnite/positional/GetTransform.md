# positional.GetTransform

> 要約: オブジェクトの`transform`を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the transform of the object.
GetTransform<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
