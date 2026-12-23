# array.Find

> 要約: 最初に一致した要素の位置を返す。無ければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the first index whose element in `Input` equals `ElementToFind`.
# Fails if ElementToFind does not exist in the array.
(Input:[]t where t:subtype(comparable)).Find<public>(ElementToFind:t)<computes><decides>:int = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.Find(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Find[20] / Find[99]` → `20=1 99=fail`

## 例
```verse
using { /Verse.org/Verse }

Contains(A:[]string, S:string)<computes>:logic =
    if (A.Find[S]) then true else false
```
