# array.ReplaceAllElements

> 要約: 一致する要素をすべて置き換える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`.
(Input:[]t where t:subtype(comparable)).ReplaceAllElements<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes>:[]t = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.ReplaceAllElements(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ReplaceAllElements(20, 1)` → `[10,1,30,1]`

## 例
```verse
using { /Verse.org/Verse }

Normalize(A:[]string)<computes>:[]string = A.ReplaceAllElements("none", "")
```
