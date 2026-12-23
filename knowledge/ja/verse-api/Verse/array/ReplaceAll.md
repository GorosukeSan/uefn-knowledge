# array.ReplaceAll

> 要約: 部分配列（並び）をすべて別の配列に置き換える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`.
# When there are multiple overlapping instances of `ElementsToReplace` in `Input`, only the position with the lowest index is replaced.
(Input:[]t where t:subtype(comparable)).ReplaceAll<public>(ElementsToReplace:[]t, Replacement:[]t)<transacts>:[]t = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `array` の値に対して `X.ReplaceAll(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `{1,2,3,1,2}.ReplaceAll({1,2}, {9}) と、空の並びで置き換え` → `[9,3,9] empty=[1,2]`

## 例
```verse
using { /Verse.org/Verse }

CollapsePairs(A:[]int)<transacts>:[]int = A.ReplaceAll(array{1, 1}, array{1})
```
