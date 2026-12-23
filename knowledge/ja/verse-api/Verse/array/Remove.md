# array.Remove

> 要約: StartIndex から StopIndex の手前までを除く。範囲外なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Succeeds if `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Remove<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.Remove(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Remove[1, 3] / Remove[2, 9]` → `1-3=[10,20] 2-9=fail`

## 例
```verse
using { /Verse.org/Verse }

# 先頭の N 個を捨てる
DropFirst(A:[]int, N:int)<decides><computes>:[]int = A.Remove[0, N]
```
