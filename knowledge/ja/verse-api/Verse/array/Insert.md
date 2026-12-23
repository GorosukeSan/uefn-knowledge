# array.Insert

> 要約: 指定位置に要素の配列を差し込んだ新しい配列を返す。位置は 0〜Length。範囲外なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `InsertionIndex`.
(Input:[]t where t:type).Insert<public>(InsertionIndex:int, ElementsToInsert:[]t)<computes><decides>:[]t = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.Insert(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Insert[1, {7,8}] / Insert[4, {9}] / Insert[5, {9}]` → `mid=[10,7,8,20,30,20] end=[10,20,30,20,9] over=fail`

## 例
```verse
using { /Verse.org/Verse }

# 先頭に 1 つ足す
Prepend(A:[]int, X:int)<computes>:[]int =
    if (R := A.Insert[0, array{X}]) then R else A
```
