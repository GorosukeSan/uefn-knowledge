# Verse.Min

> 要約: Returns the minimum of `X` and `Y`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the minimum of `X` and `Y`.
Min<public>(X:int, Y:int)<computes><predicts>:int = external {}

# Returns the minimum of `X` and `Y` unless either are `NaN`.
# Returns `NaN` if either `X` or `Y` are `NaN`.
Min<public>(X:float, Y:float)<computes><predicts>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Min(3,-2), Min(1.5,2.5), Min(NaN,1.0)` → `-2 1.500000 nan=NaN`

## 仕様
```verse
Min<public>(X:int, Y:int)<computes><predicts>:int = (X < Y) or Y
Max<public>(X:int, Y:int)<computes><predicts>:int = (X > Y) or Y
Min<public>(X:float, Y:float)<computes><predicts>:float := (X <= Y) or (X = NaN) or Y
Max<public>(X:float, Y:float)<computes><predicts>:float := (X > Y) or (X = NaN) or Y
```
- X が NaN なら `X = NaN` が成り立って X（NaN）を返す。Y が NaN なら比べた結果が偽になり Y（NaN）を返す。Verse では `NaN = NaN` が成り立つ（→ [float](../float/README.md)）。
- 引数は 2 つだけ。配列の最小値を取る関数は v43.12 時点では無い（`for` で自分で回す）。

## 注意点
- C++ の `std::min` / `fmin` と違い、NaN を無視しない（`fmin(NaN, 1) = 1` だが Verse は NaN）。

## 例
```verse
# 上限 100 に抑える（NaN はそのまま NaN）
CapAt100(X:float)<computes>:float = Min(X, 100.0)
```
