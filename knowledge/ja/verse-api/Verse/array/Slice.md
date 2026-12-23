# array.Slice

> 要約: 配列の一部を取り出す。StartIndex から StopIndex の手前まで（StopIndex 省略で最後まで）。範囲外なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Fails unless `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` containing `Input`'s elements from `StartIndex` to `Input.Length-1`.
# Succeeds if `0 <= StartIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int)<computes><decides>:[]t = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `array` の値に対して `X.Slice(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `array{10, 20, 30, 20}.Slice[1, 3] と .Slice[2]` → `[20,30] [30,20]`
- 片側だけ確認（v44.00 実機）: `境界: Slice[2,2] / Slice[4] / Slice[1,5] / Slice[3,1]` → `empty=[] end=[] over=fail reversed=fail`

## 例
```verse
using { /Verse.org/Verse }

# 先頭から最大 N 個（N が長すぎても失敗させない）
TakeFirst(A:[]int, N:int)<decides><computes>:[]int = A.Slice[0, Min(N, A.Length)]
```
