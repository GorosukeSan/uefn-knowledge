# array.ReplaceFirstElement

> 要約: 最初に一致した要素を置き換える。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` in `Input`.
# Fails if `Input` did not contain any instances of `ElementToReplace`.
(Input:[]t where t:subtype(comparable)).ReplaceFirstElement<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes><decides>:[]t = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.ReplaceFirstElement(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ReplaceFirstElement[20, 1] / [99, 1]` → `20=[10,1,30,20] 99=fail`

## 仕様
- 効果は `<computes><decides>`。

## 例
```verse
using { /Verse.org/Verse }

SwapName(A:[]string, Old:string, New:string)<computes>:[]string =
    if (R := A.ReplaceFirstElement[Old, New]) then R else A
```
