# entity_origin.GetTransform

> 要約: entity_origin が指す entity のワールド transform を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entity_origin{Entity := T}.GetTransform()` → `(L=1.000000,U=2.000000,F=3.000000)`

## 仕様
- UEFN 実機の記録: `entity_origin{Entity := T}.GetTransform()` は `(L=1.000000, U=2.000000, F=3.000000)`（`T` の位置どおり）。
- `Entity` を動かすと、次に呼んだときの値が変わる（UEFN 実機の記録: 動かす前 `(1, 2, 3)`、動かした後 `(5, 6, 7)`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

HeightOf(O:entity_origin)<transacts>:float =
    O.GetTransform().Translation.Up
```
