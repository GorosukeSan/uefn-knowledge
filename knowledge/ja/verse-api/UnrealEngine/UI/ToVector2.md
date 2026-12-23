# UI.ToVector2

> 要約: vector2i の成分を float にした vector2。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ToVector2((3,-4)i)` → `(X=3.000000,Y=-4.000000)`

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

ToFloat(V:vector2i)<transacts>:vector2 =
    ToVector2(V)
```
