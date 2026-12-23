# array.RemoveAllElements

> 要約: 一致する要素をすべて除く（無くても失敗しない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`.
(Input:[]t where t:subtype(comparable)).RemoveAllElements<public>(ElementToRemove:t)<computes>:[]t = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.RemoveAllElements(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `RemoveAllElements(20) / (99)` → `20=[10,30] 99=[10,20,30,20]`

## 例
```verse
using { /Verse.org/Verse }

Without(A:[]string, S:string)<computes>:[]string = A.RemoveAllElements(S)
```
