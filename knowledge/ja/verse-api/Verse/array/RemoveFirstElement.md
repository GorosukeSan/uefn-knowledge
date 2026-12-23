# array.RemoveFirstElement

> 要約: 最初に一致した要素を 1 つ除く。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`.
# Fails if `Input` did not contain any instances of `ElementToRemove`.
(Input:[]t where t:subtype(comparable)).RemoveFirstElement<public>(ElementToRemove:t)<computes><decides>:[]t = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.RemoveFirstElement(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `RemoveFirstElement[20] / [99]` → `20=[10,30,20] 99=fail`

## 仕様
- 効果は `<computes><decides>`。

## 例
```verse
using { /Verse.org/Verse }

# あれば最初の 1 つを消し、無ければそのまま返す
RemoveOnce(A:[]int, X:int)<computes>:[]int =
    if (R := A.RemoveFirstElement[X]) then R else A
```
