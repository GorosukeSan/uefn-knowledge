# array.ReplaceElement

> 要約: 指定位置の要素を置き換える。範囲外なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`.
# Succeeds if `0 <= IndexToReplace <= Input.Length-1`.
(Input:[]t where t:type).ReplaceElement<public>(IndexToReplace:int, ElementToReplaceWith:t)<computes><decides>:[]t = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.ReplaceElement(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ReplaceElement[0, 5] / [9, 5]` → `i0=[5,20,30,20] i9=fail`

## 例
```verse
using { /Verse.org/Verse }

SetFirst(A:[]int, X:int)<computes><decides>:[]int = A.ReplaceElement[0, X]
```
